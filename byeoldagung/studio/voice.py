"""자막 읽어주는 목소리. 모델: Supertonic 3 (Supertone, OpenRAIL-M). 본문에 AI 음성이라고 밝힌다.
사용: from voice import say;  x = say('문장', 'gung', max_len=1.8)  -> 44100Hz float 배열
"""
import os, subprocess, glob, numpy as np
R = 44100
DIR = os.environ.get('TTS_DIR', '/tmp/baepojji-tts')
NAME = 'sherpa-onnx-supertonic-3-tts-int8-2026-05-11'
URL = f'https://github.com/k2-fsa/sherpa-onnx/releases/download/tts-models/{NAME}.tar.bz2'
# 이름: (화자 번호, 높이 배율, 기본 빠르기). 다궁이와 해설은 항상 'gung'을 쓴다
CAST = {'gung': (1, 1.32, 1.0), 'other': (9, 0.96, 1.15)}
_t = None
def _tts():
    global _t
    if _t: return _t
    import sherpa_onnx as so
    d = f'{DIR}/{NAME}'
    if not os.path.exists(d + '/voice.bin'):
        os.makedirs(DIR, exist_ok=True)
        subprocess.check_call(['curl', '-fsSL', '-o', f'{DIR}/m.tar.bz2', URL])
        subprocess.check_call(['tar', 'xjf', f'{DIR}/m.tar.bz2', '-C', DIR])
    c = so.OfflineTtsConfig(model=so.OfflineTtsModelConfig(supertonic=so.OfflineTtsSupertonicModelConfig(
        duration_predictor=d+'/duration_predictor.int8.onnx', text_encoder=d+'/text_encoder.int8.onnx',
        vector_estimator=d+'/vector_estimator.int8.onnx', vocoder=d+'/vocoder.int8.onnx',
        tts_json=d+'/tts.json', unicode_indexer=d+'/unicode_indexer.bin', voice_style=d+'/voice.bin'), num_threads=2))
    _t = so.OfflineTts(c); return _t
def raw(text, sid, speed):
    import sherpa_onnx as so
    g = so.GenerationConfig(); g.sid = sid; g.speed = speed; g.num_steps = 16; g.extra = {'lang': 'ko'}
    a = _tts().generate(text, g); x = np.array(a.samples, dtype=np.float64)
    on = np.where(np.abs(x) > .015)[0]
    x = x[max(0, on[0]-int(.02*a.sample_rate)):on[-1]+int(.06*a.sample_rate)]
    return x, a.sample_rate
def say(text, who='gung', max_len=None):
    sid, pitch, speed = CAST[who]
    for _ in range(4):
        x, sr = raw(text, sid, speed / pitch)
        n = int(len(x) / sr / pitch * R)
        if not max_len or n / R <= max_len: break
        speed *= n / R / max_len * 1.03
    if max_len and n / R > max_len * 1.02: raise SystemExit(f'너무 김: {text} {n/R:.2f}s > {max_len}s')
    if speed > 1.45: print(f'주의: 너무 빠름 {speed:.2f}배 "{text}" - 장면을 늘리세요')
    y = np.interp(np.arange(n) * len(x) / n, np.arange(len(x)), x)
    return y / np.sqrt(np.mean(y**2)) * .13
def mix(music, lines):
    """lines: [(시작초, 배열)]. 말하는 동안 음악을 낮춘다"""
    v = np.zeros(len(music)); g = np.ones(len(music))
    for t, x in lines:
        i = int(t*R)
        if i + len(x) > len(v): raise SystemExit('목소리가 영상 끝을 넘음')
        if np.abs(v[i:i+len(x)]).max() > .02: raise SystemExit(f'{t}초 목소리가 앞 목소리와 겹침')
        v[i:i+len(x)] += x; g[max(0, i-3000):i+len(x)+3000] = .3
    k = 4000; g = np.convolve(np.pad(g, k//2, 'edge'), np.ones(k)/k, 'same')[k//2:k//2+len(music)]
    return np.tanh(music*g*.55 + v*1.25)

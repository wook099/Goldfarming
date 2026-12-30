#!/bin/bash
# 사용법: ./build.sh ep02 look 0:1.2 3:0.5   (장면:초 정지 이미지 v_*.jpg, 먼저 이걸로 확인)
#         ./build.sh ep02                    (전체. 끊겨도 다시 실행하면 이어서 만든다)
#         장면을 고친 뒤에는 그 장면의 q번호.mp4만 지우고 다시 실행한다
set -euo pipefail
export EP=$1; cd "$(dirname "$0")"; [ -d node_modules ] || npm install --silent
npx esbuild "episodes/$EP/scene.js" --bundle --outfile=ep.bundle.js --log-level=error
if [ "${2:-}" = look ]; then shift 2; python3 film3.py test "$@"; exit; fi
[ "$(cat .last 2>/dev/null)" = "$EP" ] || rm -f q*.mp4; echo "$EP" > .last
python3 -c "import sherpa_onnx" 2>/dev/null || pip install --break-system-packages -q sherpa-onnx
python3 "episodes/$EP/sound.py"; python3 film3.py cover
C=$(python3 film3.py count | tail -1)
python3 film3.py go $(seq 0 2 $((C-1))) & A=$!; python3 film3.py go $(seq 1 2 $((C-1))); wait $A
ffmpeg -v error -y -framerate 30 -i cover3.png -vf "scale=out_range=tv:out_color_matrix=bt709,format=yuv420p,loop=-1:1,trim=end_frame=3" -c:v libx264 -crf 18 -preset veryfast -colorspace bt709 -color_primaries bt709 -color_trc bt709 qc.mp4
{ echo "file qc.mp4"; for i in $(seq 0 $((C-1))); do echo "file q$i.mp4"; done; } > list.txt
ffmpeg -v error -y -f concat -i list.txt -i b.wav -map 0:v -map 1:a -c:v copy -af "loudnorm=I=-15:TP=-1.5,adelay=100:all=1" -ar 48000 -ac 2 -c:a aac -b:a 192k -movflags +faststart "../videos/$EP.mp4"
cp cover3.png "../covers/$EP.png"; ffprobe -v error -show_entries stream=codec_name,width,height,duration -of csv "../videos/$EP.mp4"

#!/bin/bash
# 사용법: ./build.sh 이름  ->  이름.mp4, 이름-cover.png
set -euo pipefail
N=$1; cd "$(dirname "$0")"
python3 -c "import sherpa_onnx" 2>/dev/null || pip install --break-system-packages -q sherpa-onnx
python3 snd2.py
python3 film2.py avatar; mv jobseeker-ep1-cover.png "$N-cover.png"
C=$(grep -oP 'S\.push\(\K.*(?=\);)' scene2.js | tail -1 | grep -o '\[s' | wc -l)
python3 film2.py go $(seq 0 $((C-1)))
ffmpeg -v error -y -framerate 30 -i "$N-cover.png" -vf "scale=out_range=tv:out_color_matrix=bt709,format=yuv420p,loop=-1:1,trim=end_frame=3" -c:v libx264 -crf 17 -preset veryfast -colorspace bt709 -color_primaries bt709 -color_trc bt709 pc.mp4
{ echo "file pc.mp4"; for i in $(seq 0 $((C-1))); do echo "file p$i.mp4"; done; } > list.txt
ffmpeg -v error -y -f concat -i list.txt -i b.wav -map 0:v -map 1:a -c:v copy -af "loudnorm=I=-15:TP=-1.5,adelay=100:all=1" -ar 48000 -ac 2 -c:a aac -b:a 192k -movflags +faststart "$N.mp4"
ffprobe -v error -show_entries stream=codec_name,width,height,duration -of csv "$N.mp4"

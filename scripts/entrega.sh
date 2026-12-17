#!/bin/bash
# entrega.sh entrada.mp4 salida.mp4  -> loudnorm -14 LUFS + x264 2 pasadas, < ~23 MB
set -e
IN="$1"; OUT="$2"
D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$IN")
VB=$(python3 -c "print(int(22.5*8*1024/ $D - 140))")
ffmpeg -v error -y -i "$IN" -vn -af loudnorm=I=-14:TP=-1.5:LRA=11 -ar 48000 -c:a aac -b:a 128k /tmp/_a.m4a
ffmpeg -v error -y -i "$IN" -an -c:v libx264 -preset slow -b:v ${VB}k -pass 1 -passlogfile /tmp/_p -f mp4 /dev/null
ffmpeg -v error -y -i "$IN" -i /tmp/_a.m4a -map 0:v -map 1:a -c:v libx264 -preset slow -b:v ${VB}k -pass 2 -passlogfile /tmp/_p -pix_fmt yuv420p -c:a copy -movflags +faststart "$OUT"
ls -la "$OUT"

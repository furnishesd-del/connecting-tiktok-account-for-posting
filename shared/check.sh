#!/bin/bash
# ../shared/check.sh <Name> <sheet.png>: frames, size, loudness, decode errors, silence at the end, contact sheet (run inside the video folder)
f=$1_final.mp4
(ffprobe -v error -count_frames -select_streams v -show_entries stream=nb_read_frames,width,height,duration -of csv=p=0 $f) &
(ffmpeg -hide_banner -i $f -af ebur128=peak=true,silencedetect=n=-45dB:d=0.8 -vn -f null - 2>&1 | grep -E "^ *I:|Peak:|silence_start|rror" | tail -5) &
(ffmpeg -v error -y -i $f -vf "fps=1/2,scale=144:-1,tile=14x3" -frames:v 1 $2) & wait; ls -la $f | awk '{print $5,$9}'

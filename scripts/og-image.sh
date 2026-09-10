#!/usr/bin/env bash
# public/og.png (1200×630) 생성. 링크 미리보기 카드.
# 의존: ImageMagick 7(magick), 나눔고딕 (fonts-nanum)
set -euo pipefail
cd "$(dirname "$0")/.."

B=$(fc-match -f '%{file}' "NanumGothic:weight=800")
R=$(fc-match -f '%{file}' "NanumGothic")

magick -size 1200x630 xc:'#0f1424' \
  \( -size 1200x630 xc:none -fill 'rgba(59,91,219,0.75)' -draw "circle 1050,60 1050,420" -blur 0x120 \) -compose over -composite \
  \( -size 1200x630 xc:none -fill 'rgba(12,166,120,0.55)' -draw "circle 120,620 120,900" -blur 0x120 \) -compose over -composite \
  \( -size 64x64 gradient:'#3b5bdb'-'#0ca678' -rotate -45 -gravity center -extent 64x64 \
     \( -size 64x64 xc:none -fill white -draw "roundrectangle 0,0 63,63 16,16" \) -alpha off -compose copyopacity -composite \
     -compose over -font "$B" -pointsize 40 -fill white -gravity center -annotate +0+2 f \) \
     -gravity northwest -geometry +84+72 -compose over -composite \
  -gravity northwest -font "$R" -pointsize 30 -fill 'rgba(255,255,255,0.9)' -annotate +166+90 'from104.github.io' \
  -font "$B" -pointsize 86 -fill white -annotate +84+230 '서기현' \
  -font "$R" -pointsize 34 -fill 'rgba(255,255,255,0.85)' -annotate +84+360 '만든 것과 쓴 글' \
  -font "$R" -pointsize 26 -fill 'rgba(255,255,255,0.6)' -annotate +84+520 'UNIM  ·  QCalc  ·  n2md' \
  -strip -depth 8 public/og.png

magick identify public/og.png

#!/bin/bash
# Pasang alat suara dan transkrip. Jalankan sekali di awal sesi.
set -e
cd "$(dirname "$0")"; mkdir -p suara/wh; cd suara
pip install --break-system-packages -q piper-tts sherpa-onnx playwright numpy 2>&1 | grep -iv warning || true
U=https://github.com/k2-fsa/sherpa-onnx/releases/download
[ -d vits-piper-id_ID-news_tts-medium ] || { curl -fsSL -o t.bz2 $U/tts-models/vits-piper-id_ID-news_tts-medium.tar.bz2; tar xjf t.bz2; rm t.bz2; }
[ -f wh/base-tokens.txt ] || { curl -fsSL -o w.bz2 $U/asr-models/sherpa-onnx-whisper-base.tar.bz2; tar xjf w.bz2 -C wh --strip 1; rm w.bz2; }
fc-list | grep -q Poppins || echo "PERINGATAN: font Poppins tidak ada"
echo siap

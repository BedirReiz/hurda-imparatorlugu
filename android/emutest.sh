#!/usr/bin/env bash
# Gerçek bir Android öykünücüsünde kurulum ve açılış denemesi
set -x
adb install -r out/hurda-imparatorlugu.apk || exit 1
adb logcat -c
adb shell am start -W -n com.bedirreiz.hurda/.MainActivity
sleep 25
adb exec-out screencap -p > out/test-1-acilis.png
read W H < <(adb shell wm size | grep -oE '[0-9]+x[0-9]+' | tail -1 | tr 'x' ' ')
adb shell input tap $((W/2)) $((H*92/100))   # "Hurdalığı devral" düğmesi
sleep 4
adb exec-out screencap -p > out/test-2-hurdalik.png
adb shell input tap $((W*15/100)) $((H*97/100))
sleep 2
adb shell input keyevent KEYCODE_BACK
sleep 2
adb shell pidof com.bedirreiz.hurda && echo "UYGULAMA ACIK" > out/test-durum.txt || echo "UYGULAMA KAPANDI" > out/test-durum.txt
adb logcat -d | grep -iE "chromium|console|AndroidRuntime|FATAL" > out/test-log.txt || true
cat out/test-durum.txt; grep -iE "Uncaught|FATAL|Error" out/test-log.txt | head -20 || true
exit 0

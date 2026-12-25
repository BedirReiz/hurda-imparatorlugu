#!/usr/bin/env bash
# Android SDK araçlarıyla doğrudan APK üretir (Gradle gerekmez). Kullanım: bash android/build.sh <sürüm-kodu>
set -euo pipefail
VC=${1:-1}
SDK=${ANDROID_HOME:-$ANDROID_SDK_ROOT}
BT=$(ls -d "$SDK"/build-tools/* | sort -V | tail -1)
PL="$SDK/platforms/android-34"; [ -d "$PL" ] || PL=$(ls -d "$SDK"/platforms/android-* | sort -V | tail -1)
echo "build-tools: $BT  platform: $PL"
rm -rf build out; mkdir -p build/assets/www build/classes build/dex build/gen out
cp -r index.html manifest.webmanifest css js fonts icons build/assets/www/
"$BT/aapt2" compile --dir android/res -o build/res.zip
"$BT/aapt2" link -o build/base.apk -I "$PL/android.jar" --manifest android/AndroidManifest.xml \
  -A build/assets build/res.zip --java build/gen --min-sdk-version 24 --target-sdk-version 34 \
  --version-code "$VC" --version-name "1.$VC" -0 woff2 -0 png
javac -nowarn -source 8 -target 8 -bootclasspath "$PL/android.jar" -d build/classes \
  $(find build/gen android/src -name '*.java')
"$BT/d8" --min-api 24 --lib "$PL/android.jar" --output build/dex $(find build/classes -name '*.class')
(cd build/dex && zip -q -u ../base.apk classes.dex)
"$BT/zipalign" -p -f 4 build/base.apk build/aligned.apk
KS=${KEYSTORE:-build/key.jks}
[ -f "$KS" ] || keytool -genkeypair -keystore "$KS" -storepass hurda123 -keypass hurda123 -alias hurda \
  -keyalg RSA -keysize 2048 -validity 10000 -dname "CN=Hurda Imparatorlugu" -noprompt
"$BT/apksigner" sign --ks "$KS" --ks-pass pass:hurda123 --key-pass pass:hurda123 --ks-key-alias hurda \
  --out out/hurda-imparatorlugu.apk build/aligned.apk
"$BT/apksigner" verify --print-certs out/hurda-imparatorlugu.apk | head -3
ls -la out

#!/bin/sh
# Builds with Ubuntu-packaged Android tools (see setup.sh).
# Always sign with the same laspesa.keystore, or updates won't install over the old app.
# The keystore is NOT in git. Keep your own copy safe.
set -e
cd "$(dirname "$0")"
NAME=la-spesa; EXTRA=""
SDK=/usr/lib/android-sdk/platforms/android-23/android.jar
DX=/usr/lib/android-sdk/build-tools/debian/lib/dx.jar
rm -rf build && mkdir -p build/gen build/classes
IN=.
aapt package -f -m -J build/gen -M $IN/AndroidManifest.xml $EXTRA -S $IN/res -I $SDK -F build/unsigned.apk -A $IN/assets
javac -source 8 -target 8 -nowarn -bootclasspath $SDK -cp $SDK -d build/classes $(find $IN/src build/gen -name '*.java')
java -jar $DX --dex --min-sdk-version=23 --output=build/classes.dex build/classes
cd build && aapt add -f unsigned.apk classes.dex >/dev/null && cd ..
if [ ! -f laspesa.keystore ]; then
  echo "No laspesa.keystore found: creating a NEW key. Installs over an app signed with another key will fail." >&2
  keytool -genkeypair -keystore laspesa.keystore -storepass laspesa -keypass laspesa \
    -alias laspesa -keyalg RSA -keysize 2048 -validity 10000 -dname "CN=La Spesa" >/dev/null 2>&1
fi
zipalign -f -p 4 build/unsigned.apk build/aligned.apk
apksigner sign --ks laspesa.keystore --ks-pass pass:laspesa --key-pass pass:laspesa --out $NAME.apk build/aligned.apk
apksigner verify --print-certs $NAME.apk | grep -i sha-256

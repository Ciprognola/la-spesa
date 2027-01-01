#!/bin/sh
# One-time setup on Ubuntu/Debian (or WSL): Android build tools from apt.
# The fonts are committed; this only fetches them again if they are missing.
set -e
cd "$(dirname "$0")"
PKGS="aapt apksigner android-sdk-platform-23 dalvik-exchange zipalign openjdk-17-jdk-headless"
apt-get install -y -qq $PKGS >/dev/null 2>&1 || (apt-get update -qq >/dev/null 2>&1 && apt-get install -y -qq $PKGS >/dev/null 2>&1) || sudo apt-get install -y -qq $PKGS
if [ ! -f assets/fonts/fredoka-latin-600-normal.woff2 ]; then
  mkdir -p assets/fonts /tmp/lsfonts && ( cd /tmp/lsfonts && npm pack @fontsource/fredoka @fontsource/atkinson-hyperlegible @fontsource/silkscreen >/dev/null
  for t in *.tgz; do tar xzf "$t"; cp package/files/fredoka-latin-500-normal.woff2 package/files/fredoka-latin-600-normal.woff2 package/files/atkinson-hyperlegible-latin-400-normal.woff2 package/files/atkinson-hyperlegible-latin-700-normal.woff2 package/files/silkscreen-latin-400-normal.woff2 "$OLDPWD/assets/fonts/" 2>/dev/null || true; rm -rf package; done )
fi
echo "Setup done. Now run ./build.sh"

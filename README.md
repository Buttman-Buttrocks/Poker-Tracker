# Poker Tracker Plus – Android APK

## Easiest: build in the cloud (no Android Studio)
1. Create a free GitHub account and a new repository.
2. Upload everything in this folder (keep `.github/` and `android/`).
3. Open the repo's **Actions** tab -> "Build APK" -> wait ~5 min.
4. Open the finished run, download **PokerTrackerPlus-debug-apk**, unzip, send `app-debug.apk` to your phone.
5. On the phone open the file and allow "Install unknown apps" when asked.

## Or build locally
Needs Node 22+, JDK 21 and Android Studio (SDK).
    npm install
    npx cap sync android
    cd android && ./gradlew assembleDebug
APK: android/app/build/outputs/apk/debug/app-debug.apk

## Editing the app
Edit www/index.html, then run `npx cap sync android` and rebuild.
If you add new Tailwind classes, first run: npx tailwindcss -i src/tailwind.in.css -o www/tailwind.css --minify

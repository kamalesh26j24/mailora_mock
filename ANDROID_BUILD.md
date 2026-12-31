# Building the Mailora Android APK

## Prerequisites

1. **Java JDK 17 or 21** (currently detected: `C:\Program Files\Java\jdk-18.0.1.1`)
2. **Android SDK** (via Android Studio or Android Command Line Tools)
   - Set `ANDROID_HOME` (e.g. `C:\Users\<user>\AppData\Local\Android\Sdk`)
   - Install **Android SDK Platform 35** and **Build-Tools**
   - Accept SDK licenses: `sdkmanager --licenses`

## Build Steps

From the repository root:

```powershell
# 1. Build web assets
npm.cmd run build

# 2. Sync web assets into Android project
npx.cmd cap sync android

# 3. Build the Debug APK with Gradle
cd android
.\gradlew.bat assembleDebug
```

## APK Output Locations

- **Debug APK**: `android/app/build/outputs/apk/debug/app-debug.apk`
- **Release APK** (after signing): `android/app/build/outputs/apk/release/app-release.apk`

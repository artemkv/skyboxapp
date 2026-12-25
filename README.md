```
ionic build
npx cap sync android
npx cap run android
```

To generate app icon:

- Save into /assets
- Run

```
npx @capacitor/assets generate
```

## Open the project in Android Studio

```
npx cap open android
```

## Debug over WiFi

```
adb devices
adb tcpip 5555
adb connect 192.168.0.20:5555
npx cap run android

npx cap run android --target 192.168.0.20:5555
```

## Release checklist

```
npx tsc --noEmit
```

```
npm run test
```

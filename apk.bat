@echo off
call cd android
call ./gradlew assembleDebug
call copy D:\github1\skybox\skyboxapp\android\app\build\outputs\apk\debug\app-debug.apk D:\_skybox\temp\skybox\app-debug.apk
call C:
call cd C:\mytools\skybox
call skybox.exe
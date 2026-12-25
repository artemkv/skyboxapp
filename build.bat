@echo off
call npx cap sync android
call ionic build
call npx cap sync android
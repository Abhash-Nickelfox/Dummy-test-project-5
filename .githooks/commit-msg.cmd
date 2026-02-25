@echo off
:: NFXinit Windows commit-msg hook wrapper
node "%~dp0..\scripts\gates\commitmsg.mjs" %1
exit /b %ERRORLEVEL%

@echo off
:: NFXinit Windows hook wrapper — calls Node gate runner
node "%~dp0..\scripts\gates\prepush.mjs" %*
exit /b %ERRORLEVEL%

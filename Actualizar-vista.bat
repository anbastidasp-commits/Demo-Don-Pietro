@echo off
chcp 65001 >nul
cd /d "%~dp0"

echo ==================================================
echo   Don Pietro - Generando vista previa para Chrome
echo ==================================================
echo.

call npm run static
if errorlevel 1 (
  echo.
  echo *** Hubo un error al generar la vista. Revisa el mensaje de arriba. ***
  echo.
  pause
  exit /b 1
)

set "INDEX=%~dp0out\index.html"
set "CHROME="
for %%P in (
  "%ProgramFiles%\Google\Chrome\Application\chrome.exe"
  "%ProgramFiles(x86)%\Google\Chrome\Application\chrome.exe"
  "%LocalAppData%\Google\Chrome\Application\chrome.exe"
) do if exist "%%~P" set "CHROME=%%~P"

echo.
if defined CHROME (
  echo Abriendo en Chrome...
  start "" "%CHROME%" "%INDEX%"
) else (
  echo No encontre Chrome; abro con el navegador predeterminado...
  start "" "%INDEX%"
)

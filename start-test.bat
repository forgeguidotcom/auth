@echo off
title Authenticator - test link
cd /d "%~dp0"
echo.
echo   Authenticator test launcher
echo   ---------------------------
echo.

set "PY="
where python >nul 2>nul && set "PY=python"
if not defined PY ( where py >nul 2>nul && set "PY=py" )
if not defined PY (
  echo   Python is not installed. Get it from https://www.python.org/downloads/
  echo   ^(tick "Add python.exe to PATH" during install^), then run this again.
  echo.
  pause
  exit /b
)

set "CF="
where cloudflared >nul 2>nul && set "CF=cloudflared"
if not defined CF if exist "%~dp0cloudflared.exe" set "CF=%~dp0cloudflared.exe"
if not defined CF if exist "%ProgramFiles(x86)%\cloudflared\cloudflared.exe" set "CF=%ProgramFiles(x86)%\cloudflared\cloudflared.exe"
if not defined CF if exist "%ProgramFiles%\cloudflared\cloudflared.exe" set "CF=%ProgramFiles%\cloudflared\cloudflared.exe"
if not defined CF if exist "%LOCALAPPDATA%\Microsoft\WinGet\Links\cloudflared.exe" set "CF=%LOCALAPPDATA%\Microsoft\WinGet\Links\cloudflared.exe"
if not defined CF (
  echo   Cloudflare's tunnel tool isn't installed yet. Install it once with:
  echo.
  echo       winget install --id Cloudflare.cloudflared
  echo.
  echo   ^(paste that into a Command Prompt or PowerShell^), then run this again.
  echo.
  pause
  exit /b
)

netstat -ano | findstr /r /c:"127.0.0.1:8080 .*LISTENING" >nul || start "Authenticator server" /min %PY% serve.py
timeout /t 2 /nobreak >nul

echo   1. Wait for a box with a link like:  https://some-random-words.trycloudflare.com
echo   2. Copy that https link.
echo   3. In Telegram: @BotFather ^> /mybots ^> your bot ^> Bot Settings ^> Menu Button ^> paste it.
echo   4. Open your bot and tap the button next to the message box.
echo.
echo   Keep this window open while you test. Closing it stops the link.
echo   The link changes every run, so paste the new one into BotFather each time.
echo.
"%CF%" tunnel --no-autoupdate --url http://127.0.0.1:8080
echo.
echo   The tunnel closed. Run start-test.bat again for a new link.
pause

@echo off
cd /d "%~dp0"
echo Starting Digital Forensics (CSSF4021P) 90+ Study Hub server on http://127.0.0.1:8080 ...
start "DF Study Hub Server" /min cmd /k "cd /d ""%~dp0"" && python -m http.server 8080 --bind 127.0.0.1"
timeout /t 2 /nobreak >nul
start "" "http://localhost:8080/index.html"

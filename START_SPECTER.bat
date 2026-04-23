@echo off
TITLE SPECTER OSINT SUITE // INITIALIZING
color 0b

echo.
echo  ██████╗██████╗ ███████╗ ██████╗████████╗███████╗██████╗ 
echo ██╔════╝██╔══██╗██╔════╝██╔════╝╚══██╔══╝██╔════╝██╔══██╗
echo ╚█████╗ ██████╔╝█████╗  ██║        ██║   █████╗  ██████╔╝
echo  ╚═══██╗██╔═══╝ ██╔══╝  ██║        ██║   ██╔══╝  ██╔══██╗
echo ██████╔╝██║     ███████╗╚██████╗   ██║   ███████╗██║  ██║
echo ╚═════╝ ╚═╝     ╚══════╝ ╚═════╝   ╚═╝   ╚══════╝╚═╝  ╚═╝
echo.
echo [SPECTER] Launching Intelligence Engine...
echo.

:: Verify Dependencies
echo [+] Verifying environment packages...
cd specter-api
.\venv\Scripts\python.exe -m pip install -q fastapi uvicorn httpx beautifulsoup4 requests requests-futures PySocks colorama certifi stem pandas openpyxl tomli

:: Start Backend
echo [+] Starting Specter Intelligence API (FastAPI)...
start "SPECTER API // BACKEND" cmd /k "TITLE SPECTER API // BACKEND && color 0a && .\venv\Scripts\python.exe server.py"

:: Start Frontend
echo [+] Starting Specter Liquid Glass UI (Vite)...
cd ..\specter-ui
start "SPECTER UI // FRONTEND" cmd /k "TITLE SPECTER UI // FRONTEND && color 0d && npm run dev"

:: Open Browser
echo [+] Opening Dashboard...
timeout /t 5 /nobreak > nul
start http://localhost:5173

echo.
echo [!] SPECTER SUITE IS ACTIVE.
echo [!] Check the tracing logs in the external terminal windows.
echo [!] Access the portal at: http://localhost:5173
echo.
echo Press any key to shutdown this launcher...
pause > nul

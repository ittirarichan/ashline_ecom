@echo off
echo Starting Ashline E-commerce Development Environment...
echo.

echo Starting JSON Server on port 3001...
start "JSON Server" cmd /k "npm run server"

echo Waiting for JSON Server to start...
timeout /t 3 /nobreak > nul

echo Starting Frontend Development Server on port 5173...
start "Frontend Dev" cmd /k "npm run dev"

echo.
echo Development environment started!
echo.
echo JSON Server: http://localhost:3001
echo Frontend: http://localhost:5173
echo.
echo Press any key to open the frontend in your browser...
pause > nul

start http://localhost:5173

echo.
echo Happy coding! 🚀
pause

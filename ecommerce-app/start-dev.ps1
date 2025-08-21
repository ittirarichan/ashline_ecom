Write-Host "Starting Ashline E-commerce Development Environment..." -ForegroundColor Green
Write-Host ""

Write-Host "Starting JSON Server on port 3001..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit", "-Command", "npm run server" -WindowStyle Normal

Write-Host "Waiting for JSON Server to start..." -ForegroundColor Cyan
Start-Sleep -Seconds 3

Write-Host "Starting Frontend Development Server on port 5173..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit", "-Command", "npm run dev" -WindowStyle Normal

Write-Host ""
Write-Host "Development environment started!" -ForegroundColor Green
Write-Host ""
Write-Host "JSON Server: http://localhost:3001" -ForegroundColor Cyan
Write-Host "Frontend: http://localhost:5173" -ForegroundColor Cyan
Write-Host ""

$openBrowser = Read-Host "Press Enter to open the frontend in your browser, or 'n' to skip"

if ($openBrowser -ne 'n') {
    Start-Process "http://localhost:5173"
}

Write-Host ""
Write-Host "Happy coding! 🚀" -ForegroundColor Green
Read-Host "Press Enter to exit"

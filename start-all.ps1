# Water Wise - Start All Services (Windows PowerShell)
# This script starts both frontend and backend servers

Write-Host "🌊 Water Wise - Starting Services..." -ForegroundColor Cyan
Write-Host ""

# Check if Node.js is installed
try {
    $node = Get-Command node -ErrorAction Stop
    Write-Host "✅ Node.js found: $($node.Source)" -ForegroundColor Green
} catch {
    Write-Host "❌ Node.js not found. Please install Node.js first." -ForegroundColor Red
    exit 1
}

# Get the script directory
$scriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path

# Check if frontend folder exists
if (-not (Test-Path "$scriptDir\frontend")) {
    Write-Host "❌ Frontend folder not found at $scriptDir\frontend" -ForegroundColor Red
    exit 1
}

# Check if backend folder exists
if (-not (Test-Path "$scriptDir\backend")) {
    Write-Host "❌ Backend folder not found at $scriptDir\backend" -ForegroundColor Red
    exit 1
}

Write-Host ""
Write-Host "📁 Frontend folder found: ✅" -ForegroundColor Green
Write-Host "📁 Backend folder found: ✅" -ForegroundColor Green
Write-Host ""

# Install frontend dependencies if needed
if (-not (Test-Path "$scriptDir\frontend\node_modules")) {
    Write-Host "📦 Installing frontend dependencies..." -ForegroundColor Yellow
    Push-Location "$scriptDir\frontend"
    npm install
    Pop-Location
}

# Install backend dependencies if needed
if (-not (Test-Path "$scriptDir\backend\node_modules")) {
    Write-Host "📦 Installing backend dependencies..." -ForegroundColor Yellow
    Push-Location "$scriptDir\backend"
    npm install
    Pop-Location
}

Write-Host ""
Write-Host "🚀 Starting Frontend Dev Server..." -ForegroundColor Cyan
Write-Host "   📍 Frontend: http://localhost:5173" -ForegroundColor White
Write-Host ""

# Start frontend in new window
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$scriptDir\frontend'; npm run dev" -WindowStyle Normal

Write-Host "⏳ Waiting 3 seconds before starting backend..." -ForegroundColor Yellow
Start-Sleep -Seconds 3

Write-Host ""
Write-Host "🚀 Starting Backend API Server..." -ForegroundColor Cyan
Write-Host "   📍 Backend: http://localhost:3001" -ForegroundColor White
Write-Host ""

# Start backend in new window
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$scriptDir\backend'; npm run dev" -WindowStyle Normal

Write-Host ""
Write-Host "✅ Both services are starting!" -ForegroundColor Green
Write-Host ""
Write-Host "📌 Next Steps:" -ForegroundColor Cyan
Write-Host "   1. Open http://localhost:5173 in your browser"
Write-Host "   2. Sign up with email or Google"
Write-Host "   3. Dashboard will load with sample data"
Write-Host ""
Write-Host "💡 Tips:" -ForegroundColor Yellow
Write-Host "   - Check backend console for API errors"
Write-Host "   - Check browser console (F12) for frontend errors"
Write-Host "   - Refresh browser if data doesn't load"
Write-Host ""
Write-Host "📖 Read QUICKSTART.md for detailed instructions" -ForegroundColor Cyan

# ERP WEBSITE - Start Both Backend and Frontend Servers
# This PowerShell script starts both servers simultaneously

Write-Host ""
Write-Host "================================================" -ForegroundColor Cyan
Write-Host "   ERP WEBSITE - Complete Startup" -ForegroundColor Cyan
Write-Host "================================================" -ForegroundColor Cyan
Write-Host ""

# Change to project directory
$projectDir = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location $projectDir

Write-Host "📦 Project directory: $projectDir" -ForegroundColor Green
Write-Host ""

# Check if Node is installed
Write-Host "Checking prerequisites..." -ForegroundColor Yellow
try {
    $nodeVersion = node --version
    Write-Host "✓ Node.js found: $nodeVersion" -ForegroundColor Green
} catch {
    Write-Host "✗ Node.js not found! Please install Node.js first." -ForegroundColor Red
    exit 1
}

# Install dependencies if needed
Write-Host ""
Write-Host "Installing dependencies..." -ForegroundColor Yellow

if (-not (Test-Path "node_modules")) {
    Write-Host "  → Installing backend dependencies..."
    npm install --silent
}

if (-not (Test-Path "client\node_modules")) {
    Write-Host "  → Installing frontend dependencies..."
    Set-Location "client"
    npm install --silent
    Set-Location $projectDir
}

Write-Host "✓ Dependencies ready" -ForegroundColor Green
Write-Host ""

# Create .env if it doesn't exist
if (-not (Test-Path ".env")) {
    Write-Host "⚠️  No .env file found. Creating template..." -ForegroundColor Yellow
    $envContent = @"
# ERP WEBSITE Configuration
PORT=3000
NODE_ENV=development
JWT_SECRET=your_jwt_secret_key_change_in_production
ADMIN_TOKEN=admintoken123
GOOGLE_CLIENT_ID=your_google_client_id_here
RAZORPAY_KEY_ID=
RAZORPAY_KEY_SECRET=
"@
    $envContent | Out-File -FilePath ".env" -Encoding UTF8
    Write-Host "✓ Created .env file - update GOOGLE_CLIENT_ID after Google setup" -ForegroundColor Green
}

Write-Host ""
Write-Host "🚀 Starting servers..." -ForegroundColor Green
Write-Host ""

# Start backend
Write-Host "Starting backend on http://localhost:3000..." -ForegroundColor Cyan
Start-Process -FilePath "cmd.exe" -ArgumentList "/k npm start" -WindowStyle Normal

# Wait for backend to start
Start-Sleep -Seconds 3

# Start frontend
Write-Host "Starting frontend on http://localhost:5173..." -ForegroundColor Cyan
Start-Process -FilePath "cmd.exe" -ArgumentList "/k cd client && npm run dev" -WindowStyle Normal

Write-Host ""
Write-Host "✓ Both servers are starting!" -ForegroundColor Green
Write-Host ""
Write-Host "📱 Open your browser:" -ForegroundColor Yellow
Write-Host "   http://localhost:5173" -ForegroundColor Cyan
Write-Host ""
Write-Host "💡 Tips:" -ForegroundColor Yellow
Write-Host "   • Login page: Email/Password, Google Sign-In, or Guest mode" -ForegroundColor Gray
Write-Host "   • Admin modules: Use email 'demo' with any password" -ForegroundColor Gray
Write-Host "   • Reports page: View analytics and KPI dashboards" -ForegroundColor Gray
Write-Host "   • Press Ctrl+C in each window to stop the servers" -ForegroundColor Gray
Write-Host ""

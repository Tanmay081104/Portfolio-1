# MongoDB Setup Script for Windows
# This script will guide you through installing MongoDB Community Edition

Write-Host "=== MongoDB Setup for Portfolio Backend ===" -ForegroundColor Green

# Check if MongoDB is already installed
$mongoExists = Get-Command mongod -ErrorAction SilentlyContinue
if ($mongoExists) {
    Write-Host "MongoDB is already installed!" -ForegroundColor Yellow
    Write-Host "MongoDB version: " -NoNewline
    & mongod --version
    exit 0
}

Write-Host "MongoDB is not installed. Here are your options:" -ForegroundColor Yellow
Write-Host ""
Write-Host "Option 1: Install MongoDB Community Edition (Recommended)" -ForegroundColor Cyan
Write-Host "1. Download from: https://www.mongodb.com/try/download/community"
Write-Host "2. Choose Windows x64 MSI installer"
Write-Host "3. Run the installer and follow the setup wizard"
Write-Host "4. Make sure to install MongoDB as a Service"
Write-Host "5. After installation, MongoDB will start automatically"
Write-Host ""

Write-Host "Option 2: Use MongoDB Atlas (Cloud Database)" -ForegroundColor Cyan
Write-Host "1. Go to: https://www.mongodb.com/cloud/atlas"
Write-Host "2. Create a free account"
Write-Host "3. Create a new cluster"
Write-Host "4. Get your connection string"
Write-Host "5. Update the MONGODB_URI in your .env file"
Write-Host ""

Write-Host "Option 3: Use Docker (If you have Docker installed)" -ForegroundColor Cyan
Write-Host "Run: docker run -d -p 27017:27017 --name mongodb mongo:latest"
Write-Host ""

Write-Host "After installing MongoDB, run: npm run dev" -ForegroundColor Green
Write-Host "Your backend will be available at: http://localhost:5000" -ForegroundColor Green

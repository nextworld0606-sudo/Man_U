# ============================================
# Auto Setup Script - Manchester United Store
# ============================================

Write-Host "🚀 Manchester United Store - MySQL Setup" -ForegroundColor Cyan
Write-Host "=========================================" -ForegroundColor Cyan
Write-Host ""

$projectRoot = "C:\Users\Administrator\Desktop\Man_U"

# Step 1: Import Database Schema
Write-Host "📦 Step 1: Importing database schema..." -ForegroundColor Yellow
$schemaPath = "$projectRoot\database\schema.sql"
$seedPath = "$projectRoot\database\seed-products.sql"

if (Test-Path $schemaPath) {
    Write-Host "   - Found schema.sql" -ForegroundColor Green
    Write-Host "   ⚠️  Please run this in MySQL:" -ForegroundColor Magenta
    Write-Host "      mysql -u root < $schemaPath" -ForegroundColor White
    Write-Host "      mysql -u root manu_web < $seedPath" -ForegroundColor White
} else {
    Write-Host "   ❌ schema.sql not found!" -ForegroundColor Red
}

Write-Host ""
Read-Host "Press Enter after you've imported the database..."

# Step 2: Install Backend Dependencies
Write-Host "📦 Step 2: Installing backend dependencies..." -ForegroundColor Yellow
Set-Location "$projectRoot\server"

if (!(Test-Path "node_modules")) {
    Write-Host "   - Running npm install..." -ForegroundColor Green
    npm install
} else {
    Write-Host "   - Dependencies already installed ✅" -ForegroundColor Green
}

# Step 3: Seed Admin User
Write-Host ""
Write-Host "👤 Step 3: Creating admin user..." -ForegroundColor Yellow
npm run seed

# Step 4: Replace Frontend Services
Write-Host ""
Write-Host "🔄 Step 4: Replacing frontend services..." -ForegroundColor Yellow
Set-Location "$projectRoot\manutd-store\src"

# Backup old services
if (Test-Path "services") {
    if (!(Test-Path "services-old")) {
        Write-Host "   - Backing up old services..." -ForegroundColor Green
        Rename-Item "services" "services-old"
    } else {
        Write-Host "   - Old services already backed up" -ForegroundColor Green
        Remove-Item "services" -Recurse -Force
    }
}

# Rename services-mysql to services
if (Test-Path "services-mysql") {
    Write-Host "   - Activating MySQL services..." -ForegroundColor Green
    Rename-Item "services-mysql" "services"
} else {
    Write-Host "   ❌ services-mysql folder not found!" -ForegroundColor Red
}

# Step 5: Update .env
Write-Host ""
Write-Host "⚙️  Step 5: Checking .env configuration..." -ForegroundColor Yellow
Set-Location "$projectRoot\manutd-store"

if (!(Test-Path ".env")) {
    Write-Host "   - Creating .env file..." -ForegroundColor Green
    "REACT_APP_API_BASE=http://localhost:4000/api" | Out-File -FilePath ".env" -Encoding UTF8
} else {
    Write-Host "   - .env already exists ✅" -ForegroundColor Green
}

# Step 6: Install Frontend Dependencies
Write-Host ""
Write-Host "📦 Step 6: Installing frontend dependencies..." -ForegroundColor Yellow

if (!(Test-Path "node_modules")) {
    Write-Host "   - Running npm install..." -ForegroundColor Green
    npm install
} else {
    Write-Host "   - Dependencies already installed ✅" -ForegroundColor Green
}

# Done
Write-Host ""
Write-Host "=========================================" -ForegroundColor Cyan
Write-Host "✅ Setup completed successfully!" -ForegroundColor Green
Write-Host ""
Write-Host "🚀 Next steps:" -ForegroundColor Cyan
Write-Host "   1. Start backend:  cd server && npm run dev" -ForegroundColor White
Write-Host "   2. Start frontend: cd manutd-store && npm run dev" -ForegroundColor White
Write-Host ""
Write-Host "🔐 Admin Login:" -ForegroundColor Cyan
Write-Host "   Email: admin@manutd.com" -ForegroundColor White
Write-Host "   Password: hoilamgicut" -ForegroundColor White
Write-Host ""
Write-Host "📖 Documentation:" -ForegroundColor Cyan
Write-Host "   - QUICK-START.md" -ForegroundColor White
Write-Host "   - README-MYSQL.md" -ForegroundColor White
Write-Host "   - PRODUCTS-GUIDE.md" -ForegroundColor White
Write-Host ""

Set-Location $projectRoot

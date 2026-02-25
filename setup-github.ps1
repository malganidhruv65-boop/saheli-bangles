#!/usr/bin/env pwsh
# Saheli Bangles - Git & GitHub Setup Script
# Run this AFTER installing Git and configuring user.name and user.email

Write-Host "================================" -ForegroundColor Cyan
Write-Host "Saheli Bangles - GitHub Deployment Script" -ForegroundColor Cyan
Write-Host "================================" -ForegroundColor Cyan
Write-Host ""

# Check if Git is installed
Write-Host "Checking Git installation..." -ForegroundColor Yellow
$gitVersion = git --version 2>&1
if ($LASTEXITCODE -eq 0) {
    Write-Host "✓ Git is installed: $gitVersion" -ForegroundColor Green
} else {
    Write-Host "✗ Git is NOT installed. Please install Git first." -ForegroundColor Red
    Write-Host "Download from: https://git-scm.com/download/win" -ForegroundColor Yellow
    exit 1
}

Write-Host ""

# Check if Git is configured
Write-Host "Checking Git configuration..." -ForegroundColor Yellow
$gitUser = git config --global user.name
$gitEmail = git config --global user.email

if ($gitUser -and $gitEmail) {
    Write-Host "✓ Git configured as: $gitUser <$gitEmail>" -ForegroundColor Green
} else {
    Write-Host "✗ Git not configured. Setting up now..." -ForegroundColor Red
    $name = Read-Host "Enter your name"
    $email = Read-Host "Enter your email"
    git config --global user.name "$name"
    git config --global user.email "$email"
    Write-Host "✓ Git configured successfully" -ForegroundColor Green
}

Write-Host ""

# Navigate to project
Write-Host "Initializing Git repository..." -ForegroundColor Yellow
$projectPath = "c:\Users\malga\OneDrive\Desktop\saheli-bangles"
cd $projectPath

# Check if .git exists
if (Test-Path ".git") {
    Write-Host "✓ Git repository already initialized" -ForegroundColor Green
} else {
    Write-Host "Creating new Git repository..." -ForegroundColor Yellow
    git init
    Write-Host "✓ Git repository initialized" -ForegroundColor Green
}

Write-Host ""

# Add all files
Write-Host "Adding files to Git..." -ForegroundColor Yellow
git add .
Write-Host "✓ Files added" -ForegroundColor Green

Write-Host ""

# Create initial commit if needed
$commits = git rev-list --count HEAD 2>&1
if ($commits -eq 0) {
    Write-Host "Creating initial commit..." -ForegroundColor Yellow
    git commit -m "Initial commit: Complete Saheli Bangles ecommerce platform"
    Write-Host "✓ Initial commit created" -ForegroundColor Green
} else {
    Write-Host "✓ Repository already has commits" -ForegroundColor Green
}

Write-Host ""
Write-Host "================================" -ForegroundColor Cyan
Write-Host "Setup Complete!" -ForegroundColor Green
Write-Host "================================" -ForegroundColor Cyan
Write-Host ""

# Show next steps
Write-Host "NEXT STEPS:" -ForegroundColor Yellow
Write-Host ""
Write-Host "1. Create GitHub repository at https://github.com/new" -ForegroundColor Cyan
Write-Host "   - Repository name: saheli-bangles" -ForegroundColor Cyan
Write-Host "   - Make it PUBLIC" -ForegroundColor Cyan
Write-Host ""

Write-Host "2. Run these commands (replace USERNAME with your GitHub username):" -ForegroundColor Cyan
Write-Host ""
Write-Host "   git remote add origin https://github.com/USERNAME/saheli-bangles.git" -ForegroundColor Green
Write-Host "   git branch -M main" -ForegroundColor Green
Write-Host "   git push -u origin main" -ForegroundColor Green
Write-Host ""

Write-Host "3. Follow the deployment guide: GITHUB_DEPLOYMENT.md" -ForegroundColor Cyan
Write-Host ""

# Show current status
Write-Host "Current Git Status:" -ForegroundColor Yellow
Write-Host ""
git status
Write-Host ""
Write-Host "✓ You're ready to push to GitHub!" -ForegroundColor Green
Write-Host ""

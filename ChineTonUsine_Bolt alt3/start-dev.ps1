# Script de démarrage pour l'application React
Set-Location -Path $PSScriptRoot
Write-Host "Démarrage de l'application ChineTonUsine..." -ForegroundColor Green
Write-Host "Répertoire: $(Get-Location)" -ForegroundColor Yellow

# Construire l'application
Write-Host "Construction de l'application..." -ForegroundColor Cyan
npm run build

if ($LASTEXITCODE -eq 0) {
    Write-Host "Construction réussie ! Démarrage du serveur..." -ForegroundColor Green
    Set-Location -Path "dist"
    npx serve . --single -p 3000
}
else {
    Write-Host "Erreur lors de la construction !" -ForegroundColor Red
    pause
}

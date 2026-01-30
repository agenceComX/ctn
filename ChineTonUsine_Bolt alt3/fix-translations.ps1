# Script PowerShell pour corriger les problèmes de traduction
# Correction des erreurs de traduction i18n

Write-Host "🔧 CORRECTION DES TRADUCTIONS - Début" -ForegroundColor Yellow

# 1. Arrêter le serveur de développement
Write-Host "1. Arrêt du serveur de développement..." -ForegroundColor Blue
try {
    taskkill /F /IM node.exe 2>$null
    Write-Host "✅ Serveur arrêté" -ForegroundColor Green
}
catch {
    Write-Host "⚠️ Aucun serveur à arrêter" -ForegroundColor Yellow
}

# 2. Nettoyer les caches npm et vite
Write-Host "2. Nettoyage des caches..." -ForegroundColor Blue
npm cache clean --force
if (Test-Path "node_modules\.vite") {
    Remove-Item -Recurse -Force "node_modules\.vite"
    Write-Host "✅ Cache Vite supprimé" -ForegroundColor Green
}

# 3. Redémarrer le serveur
Write-Host "3. Redémarrage du serveur..." -ForegroundColor Blue
Start-Process -FilePath "cmd" -ArgumentList "/c npm run dev" -NoNewWindow -Wait:$false

Write-Host "✅ CORRECTION TERMINÉE" -ForegroundColor Green
Write-Host ""
Write-Host "📝 Instructions supplémentaires:" -ForegroundColor Yellow
Write-Host "1. Ouvrez votre navigateur à http://localhost:5173" -ForegroundColor White
Write-Host "2. Appuyez sur F12 pour ouvrir la console" -ForegroundColor White
Write-Host "3. Copiez et exécutez le contenu du fichier 'clear-i18n-cache.js'" -ForegroundColor White
Write-Host "4. La page se rechargera automatiquement" -ForegroundColor White

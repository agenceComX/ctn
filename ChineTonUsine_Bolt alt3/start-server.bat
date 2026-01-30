@echo off
cd /d "%~dp0"
echo Démarrage du serveur de développement...
echo Répertoire: %CD%
npm run start
if errorlevel 1 (
    echo npm run start a échoué, essai avec npm run dev:safe...
    npm run dev:safe
)
pause

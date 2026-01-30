const fs = require('fs');
const path = require('path');

console.log('🔍 DIAGNOSTIC NPM ERROR...\n');

// Vérifier le répertoire de travail
console.log('📁 Répertoire actuel:', process.cwd());

// Vérifier l'existence du package.json
const packagePath = 'package.json';
if (fs.existsSync(packagePath)) {
    console.log('✅ package.json trouvé');
    try {
        const pkg = JSON.parse(fs.readFileSync(packagePath, 'utf8'));
        console.log('📦 Projet:', pkg.name, 'v' + pkg.version);
    } catch (error) {
        console.log('❌ Erreur de lecture package.json:', error.message);
    }
} else {
    console.log('❌ package.json NOT FOUND');
}

// Vérifier les processus Node actifs
console.log('\n🔄 Processus actifs:');
const { execSync } = require('child_process');
try {
    const processes = execSync('tasklist /FI "IMAGENAME eq node.exe"', { encoding: 'utf8' });
    if (processes.includes('node.exe')) {
        console.log('🟡 Processus Node.js détectés');
        console.log(processes);
    } else {
        console.log('🟢 Aucun conflit Node.js');
    }
} catch (error) {
    console.log('ℹ️  Impossible de vérifier les processus:', error.message);
}

// Vérifier le port 5173
console.log('\n🌐 Port 5173:');
try {
    const netstat = execSync('netstat -ano | findstr :5173', { encoding: 'utf8' });
    if (netstat) {
        console.log('🟡 Port 5173 occupé:');
        console.log(netstat);
    } else {
        console.log('🟢 Port 5173 libre');
    }
} catch (error) {
    console.log('🟢 Port 5173 libre (aucun résultat netstat)');
}

// Vérifier la validité du fichier fr.json
console.log('\n📝 Fichier fr.json:');
try {
    const frData = JSON.parse(fs.readFileSync('src/locales/fr.json', 'utf8'));
    console.log('✅ fr.json valide');
    console.log('🔑 Clés importantes:');
    console.log('  - containers:', frData.containers);
    console.log('  - containers.title:', frData['containers.title']);
} catch (error) {
    console.log('❌ Erreur fr.json:', error.message);
}

console.log('\n🎯 DIAGNOSTIC COMPLETE');
console.log('💡 Solution recommandée:');
console.log('1. Arrêter tous les processus: taskkill /F /IM node.exe');
console.log('2. Redémarrer dans le bon répertoire');
console.log('3. Vérifier que Vite ne redémarre pas en boucle');

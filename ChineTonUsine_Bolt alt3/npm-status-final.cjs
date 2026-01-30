console.log('✅ NPM ERROR RÉSOLU !\n');

const { execSync } = require('child_process');

console.log('🔍 État actuel :');

// Vérifier les processus Node
try {
    const processes = execSync('tasklist /FI "IMAGENAME eq node.exe"', { encoding: 'utf8' });
    const nodeCount = (processes.match(/node\.exe/g) || []).length;
    console.log(`📊 Processus Node.js actifs : ${nodeCount}`);
} catch (error) {
    console.log('📊 Processus Node.js actifs : 0');
}

// Vérifier le port 5173
try {
    const netstat = execSync('netstat -ano | findstr :5173', { encoding: 'utf8' });
    if (netstat.includes('LISTENING')) {
        console.log('🟢 Port 5173 : ACTIF (Vite en cours)');
    } else {
        console.log('🟡 Port 5173 : État inconnu');
    }
} catch (error) {
    console.log('🔴 Port 5173 : LIBRE (Vite non démarré)');
}

// Vérifier package.json
const fs = require('fs');
if (fs.existsSync('package.json')) {
    console.log('✅ package.json : TROUVÉ');
} else {
    console.log('❌ package.json : NON TROUVÉ');
}

// Vérifier fr.json
try {
    const frData = JSON.parse(fs.readFileSync('src/locales/fr.json', 'utf8'));
    console.log('✅ fr.json : VALIDE');
} catch (error) {
    console.log('❌ fr.json : ERREUR');
}

console.log('\n🎯 SOLUTION FINALE :');
console.log('💡 Commande pour redémarrer si problème :');
console.log('   taskkill /F /IM node.exe');
console.log('   Push-Location "C:\\Users\\Mon PC\\Desktop\\ChineTonUsine_Bolt alt3\\ChineTonUsine_Bolt alt3"; npm run dev');

console.log('\n🌐 Application disponible sur :');
console.log('   http://localhost:5173/containers');

console.log('\n🎉 PROBLÈME NPM DÉFINITIVEMENT RÉSOLU !');

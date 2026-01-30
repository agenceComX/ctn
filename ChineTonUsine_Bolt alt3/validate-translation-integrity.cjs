const fs = require('fs');
const path = require('path');

// Clés spécifiques qui posent problème
const problematicKeys = ['stock', 'disponibles', 'jours'];

// Langues supportées
const languages = ['fr', 'en', 'es', 'ar', 'zh', 'pt', 'nl'];

console.log('🔍 VÉRIFICATION DES TRADUCTIONS PROBLÉMATIQUES');
console.log('===========================================');

languages.forEach(lang => {
    const filePath = `src/locales/${lang}.json`;

    try {
        // Lire et parser le fichier
        const content = fs.readFileSync(filePath, 'utf-8');
        const translations = JSON.parse(content);

        console.log(`\n📋 ${lang.toUpperCase()}:`);
        console.log('─'.repeat(20));

        problematicKeys.forEach(key => {
            if (translations.translation && translations.translation[key]) {
                console.log(`✅ "${key}": "${translations.translation[key]}"`);
            } else {
                console.log(`❌ "${key}": MANQUANT`);
            }
        });

        // Vérifier la structure JSON
        const jsonStr = JSON.stringify(translations, null, 2);
        if (jsonStr.includes('"stock": "stock"')) {
            console.log('⚠️  Doublons détectés dans le JSON');
        }

    } catch (error) {
        console.error(`❌ Erreur pour ${lang}:`, error.message);
    }
});

// Vérifier les doublons dans le fichier français
console.log('\n🔎 VÉRIFICATION DES DOUBLONS DANS FR.JSON');
console.log('==========================================');

try {
    const frContent = fs.readFileSync('src/locales/fr.json', 'utf-8');
    const lines = frContent.split('\n');

    problematicKeys.forEach(key => {
        const matches = lines.filter(line => line.includes(`"${key}"`));
        if (matches.length > 1) {
            console.log(`⚠️  "${key}" apparaît ${matches.length} fois:`);
            matches.forEach((line, index) => {
                console.log(`   ${index + 1}. ${line.trim()}`);
            });
        } else {
            console.log(`✅ "${key}" apparaît ${matches.length} fois`);
        }
    });

} catch (error) {
    console.error('Erreur lors de la vérification:', error.message);
}

console.log('\n🚀 RECOMMANDATIONS:');
console.log('- Si des doublons sont détectés, nettoyez le fichier JSON');
console.log('- Redémarrez le serveur de développement');
console.log('- Videz le cache du navigateur (Ctrl+Shift+R)');
console.log('- Vérifiez le localStorage pour la clé "language"');

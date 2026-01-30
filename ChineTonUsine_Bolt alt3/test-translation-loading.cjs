const fs = require('fs');

// Test de chargement des traductions comme le fait l'application
console.log('🧪 TEST DE CHARGEMENT DES TRADUCTIONS');
console.log('=====================================');

try {
    // Simuler l'importation des fichiers
    const frTranslation = JSON.parse(fs.readFileSync('src/locales/fr.json', 'utf-8'));
    const enTranslation = JSON.parse(fs.readFileSync('src/locales/en.json', 'utf-8'));

    // Simuler la configuration i18n
    const resources = {
        fr: { translation: frTranslation.translation },
        en: { translation: enTranslation.translation }
    };

    // Tester les clés problématiques
    const testKeys = ['stock', 'disponibles', 'jours'];

    console.log('\n🔍 VÉRIFICATION DU CHARGEMENT:');
    console.log('─'.repeat(40));

    testKeys.forEach(key => {
        const frValue = resources.fr.translation[key];
        const enValue = resources.en.translation[key];

        console.log(`\n🔑 Clé: "${key}"`);
        console.log(`  FR: ${frValue ? `"${frValue}"` : '❌ MANQUANT'}`);
        console.log(`  EN: ${enValue ? `"${enValue}"` : '❌ MANQUANT'}`);
    });

    // Vérifier la structure des ressources
    console.log('\n📊 STATISTIQUES DES RESSOURCES:');
    console.log('─'.repeat(40));
    console.log(`FR: ${Object.keys(resources.fr.translation).length} clés`);
    console.log(`EN: ${Object.keys(resources.en.translation).length} clés`);

    // Test de JSON valide
    console.log('\n✅ VALIDATION JSON:');
    console.log('─'.repeat(40));
    console.log('✅ Tous les fichiers JSON sont valides');
    console.log('✅ Structure resources prête pour i18n');

} catch (error) {
    console.error('❌ ERREUR:', error.message);
    console.log('\n🔧 Solutions possibles:');
    console.log('1. Vérifier la syntaxe JSON des fichiers');
    console.log('2. Vérifier que les fichiers existent');
    console.log('3. Redémarrer le serveur de développement');
}

console.log('\n🎯 ACTIONS SUIVANTES:');
console.log('─'.repeat(40));
console.log('1. ✅ Serveur redémarré avec fichiers nettoyés');
console.log('2. 🌐 Ouvrez http://localhost:5173/');
console.log('3. 🔄 Videz le cache navigateur (Ctrl+Shift+R)');
console.log('4. 🧪 Testez les pages produits pour vérifier les traductions');

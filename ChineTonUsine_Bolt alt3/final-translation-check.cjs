const fs = require('fs');
const path = require('path');

// Chemin vers les fichiers de traduction
const localesDir = path.join(__dirname, 'src', 'locales');

function compareTranslations() {
    const languages = ['fr', 'en', 'es', 'ar', 'zh', 'pt', 'nl'];
    const stats = {};

    console.log('📊 Comparaison des traductions entre toutes les langues...\n');

    // Charger toutes les traductions
    languages.forEach(lang => {
        const filePath = path.join(localesDir, `${lang}.json`);
        if (fs.existsSync(filePath)) {
            const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
            const keys = Object.keys(data.translation);
            stats[lang] = {
                count: keys.length,
                keys: keys
            };
        }
    });

    // Afficher les statistiques
    console.log('🔢 Nombre de traductions par langue :');
    Object.entries(stats).forEach(([lang, data]) => {
        console.log(`   ${lang.toUpperCase()}: ${data.count} clés`);
    });

    // Trouver les clés communes
    const allKeys = new Set();
    Object.values(stats).forEach(data => {
        data.keys.forEach(key => allKeys.add(key));
    });

    console.log(`\n📋 Total des clés uniques : ${allKeys.size}`);

    // Vérifier les clés manquantes
    console.log('\n🔍 Clés manquantes par langue :');
    Object.entries(stats).forEach(([lang, data]) => {
        const missingKeys = Array.from(allKeys).filter(key => !data.keys.includes(key));
        if (missingKeys.length > 0) {
            console.log(`   ${lang.toUpperCase()}: ${missingKeys.length} manquantes`);
            if (missingKeys.length <= 5) {
                console.log(`      ${missingKeys.join(', ')}`);
            } else {
                console.log(`      ${missingKeys.slice(0, 5).join(', ')}...`);
            }
        } else {
            console.log(`   ${lang.toUpperCase()}: ✅ Complète`);
        }
    });

    // Vérifier les clés importantes
    const importantKeys = [
        'chine.ton.usine', 'chinetonusine',
        'pret.commencer', 'rejoignez.milliers.entreprises.confiance',
        'crer.un.compte', 'se.connecter',
        'electronique', 'qualite.garantie', 'livraison.mondiale'
    ];

    console.log('\n🎯 Vérification des clés importantes :');
    importantKeys.forEach(key => {
        console.log(`\n   🔑 "${key}":`);
        languages.forEach(lang => {
            if (stats[lang] && stats[lang].keys.includes(key)) {
                const data = JSON.parse(fs.readFileSync(path.join(localesDir, `${lang}.json`), 'utf8'));
                console.log(`      ${lang.toUpperCase()}: "${data.translation[key]}"`);
            } else {
                console.log(`      ${lang.toUpperCase()}: ❌ MANQUANT`);
            }
        });
    });
}

compareTranslations();

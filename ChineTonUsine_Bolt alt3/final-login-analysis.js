// Analyse finale de toutes les pages de connexion (avec bon chemin)
import fs from 'fs';
import path from 'path';

console.log('🔍 ANALYSE FINALE - Toutes les pages de connexion...\n');

const loginPages = [
    'src/pages/LoginPage.tsx',
    'src/pages/LoginPageNew.tsx',
    'src/pages/UniversalLoginPage.tsx'  // Chemin corrigé
];

let allKeys = new Set();
let pageResults = {};

loginPages.forEach(pagePath => {
    console.log(`📄 ${path.basename(pagePath)}:`);

    if (!fs.existsSync(pagePath)) {
        console.log('   ❌ Fichier non trouvé');
        console.log('');
        return;
    }

    const content = fs.readFileSync(pagePath, 'utf8');
    const translationKeyRegex = /t\(['"`]([^'"`]+)['"`]\)/g;
    const matches = [...content.matchAll(translationKeyRegex)];
    const extractedKeys = [...new Set(matches.map(match => match[1]))];

    pageResults[pagePath] = extractedKeys;
    extractedKeys.forEach(key => allKeys.add(key));

    console.log(`   ✅ ${extractedKeys.length} clés de traduction`);
    console.log('');
});

console.log(`🎯 TOTAL: ${allKeys.size} clés uniques à travers toutes les pages\n`);

// Vérification finale dans tous les fichiers de traduction
const languages = ['fr', 'en', 'es', 'ar', 'zh', 'pt', 'nl'];
let anyMissing = false;

console.log('🌍 Vérification dans tous les fichiers de langue:\n');

languages.forEach(lang => {
    const filePath = path.join('src/locales', `${lang}.json`);

    try {
        const fileContent = fs.readFileSync(filePath, 'utf8');
        const data = JSON.parse(fileContent);

        const missing = Array.from(allKeys).filter(key => !data.translation || !data.translation[key]);

        if (missing.length === 0) {
            console.log(`✅ ${lang}.json: COMPLET (${allKeys.size}/${allKeys.size})`);
        } else {
            console.log(`❌ ${lang}.json: ${missing.length} manquantes - ${missing.join(', ')}`);
            anyMissing = true;
        }

    } catch (error) {
        console.error(`❌ Erreur ${lang}.json:`, error.message);
        anyMissing = true;
    }
});

console.log('\n' + '='.repeat(50));
if (!anyMissing) {
    console.log('🎉 SUCCÈS TOTAL ! Toutes les traductions sont complètes !');
    console.log('🚀 Plus d\'erreurs de clés manquantes dans la console !');
} else {
    console.log('⚠️  Il reste des clés à corriger...');
}
console.log('='.repeat(50));

// Analyse complète de toutes les pages de connexion
import fs from 'fs';
import path from 'path';

console.log('🔍 Analyse complète des pages de connexion...\n');

const loginPages = [
    'src/pages/LoginPage.tsx',
    'src/pages/LoginPageNew.tsx',
    'src/components/auth/UniversalLoginPage.tsx'
];

let allKeys = new Set();
let pageResults = {};

loginPages.forEach(pagePath => {
    console.log(`📄 Analyse de ${path.basename(pagePath)}:`);

    if (!fs.existsSync(pagePath)) {
        console.log('   ❌ Fichier non trouvé\n');
        return;
    }

    const content = fs.readFileSync(pagePath, 'utf8');
    const translationKeyRegex = /t\(['"`]([^'"`]+)['"`]\)/g;
    const matches = [...content.matchAll(translationKeyRegex)];
    const extractedKeys = [...new Set(matches.map(match => match[1]))];

    pageResults[pagePath] = extractedKeys;
    extractedKeys.forEach(key => allKeys.add(key));

    console.log(`   📊 ${extractedKeys.length} clés trouvées`);
    if (extractedKeys.length <= 5) {
        extractedKeys.forEach(key => console.log(`     - ${key}`));
    }
    console.log('');
});

console.log(`🌐 Total des clés uniques: ${allKeys.size}\n`);

// Vérifier toutes les clés dans tous les fichiers de traduction
const languages = ['fr', 'en', 'es', 'ar', 'zh', 'pt', 'nl'];
let globalMissing = new Set();

languages.forEach(lang => {
    const filePath = path.join('src/locales', `${lang}.json`);

    try {
        const fileContent = fs.readFileSync(filePath, 'utf8');
        const data = JSON.parse(fileContent);

        const missing = Array.from(allKeys).filter(key => !data.translation || !data.translation[key]);
        missing.forEach(key => globalMissing.add(key));

        console.log(`🏷️  ${lang}.json: ${allKeys.size - missing.length}/${allKeys.size} présentes`);
        if (missing.length > 0) {
            console.log(`   ❌ Manquantes (${missing.length}): ${missing.join(', ')}`);
        }

    } catch (error) {
        console.error(`❌ Erreur pour ${lang}.json:`, error.message);
    }
});

if (globalMissing.size === 0) {
    console.log('\n🎉 PARFAIT ! Toutes les clés de traduction sont présentes dans tous les fichiers !');
} else {
    console.log(`\n⚠️  Il reste ${globalMissing.size} clés manquantes globalement:`);
    Array.from(globalMissing).forEach(key => console.log(`   - ${key}`));
}

// Script pour analyser toutes les pages d'authentification
import fs from 'fs';
import path from 'path';

console.log('🔍 Analyse complète des traductions dans les pages d\'authentification...\n');

// Pages d'authentification à analyser
const authPages = [
    'src/pages/UniversalLoginPage.tsx',
    'src/pages/LoginPage.tsx',
    'src/pages/LoginPageNew.tsx',
    'src/pages/RegisterPage.tsx',
    'src/pages/RegisterPageNew.tsx'
];

const allTranslationKeys = new Set();

// Analyser chaque page
authPages.forEach(pagePath => {
    if (fs.existsSync(pagePath)) {
        console.log(`📄 Analyse de ${pagePath}:`);

        const content = fs.readFileSync(pagePath, 'utf8');
        const translationKeyRegex = /t\(['"`]([^'"`]+)['"`]\)/g;
        const matches = [...content.matchAll(translationKeyRegex)];
        const pageKeys = [...new Set(matches.map(match => match[1]))];

        console.log(`  📊 ${pageKeys.length} clés trouvées`);
        pageKeys.forEach(key => {
            allTranslationKeys.add(key);
            console.log(`    • ${key}`);
        });
        console.log('');

    } else {
        console.log(`⚠️  ${pagePath} n'existe pas\n`);
    }
});

const uniqueKeys = Array.from(allTranslationKeys).sort();
console.log(`🎯 Total: ${uniqueKeys.length} clés uniques dans toutes les pages d'authentification\n`);

// Vérifier chaque langue
const languages = ['fr', 'en', 'es', 'ar', 'zh', 'pt', 'nl'];

console.log('🔤 Vérification des traductions par langue:\n');

languages.forEach(lang => {
    const filePath = path.join('src/locales', `${lang}.json`);

    try {
        const fileContent = fs.readFileSync(filePath, 'utf8');
        const data = JSON.parse(fileContent);

        const missingKeys = [];
        const presentKeys = [];

        uniqueKeys.forEach(key => {
            if (data.translation[key]) {
                presentKeys.push(key);
            } else {
                missingKeys.push(key);
            }
        });

        console.log(`🏷️  ${lang}.json:`);
        console.log(`  ✅ ${presentKeys.length}/${uniqueKeys.length} clés présentes`);

        if (missingKeys.length > 0) {
            console.log(`  ❌ ${missingKeys.length} clés manquantes:`);
            missingKeys.forEach(key => {
                console.log(`    • ${key}`);
            });
        } else {
            console.log(`  🎉 Toutes les clés sont présentes !`);
        }
        console.log('');

    } catch (error) {
        console.error(`❌ Erreur pour ${lang}.json:`, error.message);
    }
});

// Générer la liste des clés manquantes pour un éventuel ajout
console.log('📋 Liste complète des clés d\'authentification:');
uniqueKeys.forEach((key, index) => {
    console.log(`${index + 1}. "${key}"`);
});

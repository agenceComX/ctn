// Script pour analyser les clés manquantes dans la page de connexion
import fs from 'fs';
import path from 'path';

console.log('🔍 Analyse en temps réel des traductions de la page de connexion...\n');

// Analyser UniversalLoginPage
const loginPagePath = 'src/pages/UniversalLoginPage.tsx';

if (!fs.existsSync(loginPagePath)) {
    console.error('❌ Fichier UniversalLoginPage.tsx non trouvé');
    process.exit(1);
}

const loginPageContent = fs.readFileSync(loginPagePath, 'utf8');

// Extraire toutes les clés de traduction t('...')
const translationKeyRegex = /t\(['"`]([^'"`]+)['"`]\)/g;
const matches = [...loginPageContent.matchAll(translationKeyRegex)];
const extractedKeys = [...new Set(matches.map(match => match[1]))];

console.log('📝 Clés de traduction trouvées dans UniversalLoginPage:');
extractedKeys.sort().forEach((key, index) => {
    console.log(`  ${index + 1}. ${key}`);
});
console.log(`\n📊 Total: ${extractedKeys.length} clés de traduction uniques\n`);

// Vérifier chaque langue
const languages = ['fr', 'en', 'es', 'ar', 'zh', 'pt', 'nl'];
let allMissingKeys = new Set();

console.log('🔤 Vérification par langue:\n');

languages.forEach(lang => {
    const filePath = path.join('src/locales', `${lang}.json`);

    try {
        const fileContent = fs.readFileSync(filePath, 'utf8');
        const data = JSON.parse(fileContent);

        const missingKeys = [];
        const presentKeys = [];

        extractedKeys.forEach(key => {
            if (data.translation && data.translation[key]) {
                presentKeys.push(key);
            } else {
                missingKeys.push(key);
                allMissingKeys.add(key);
            }
        });

        console.log(`🏷️  ${lang}.json:`);
        console.log(`  ✅ ${presentKeys.length}/${extractedKeys.length} clés présentes`);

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

// Résumé des clés manquantes globalement
if (allMissingKeys.size > 0) {
    console.log('🎯 Clés manquantes dans au moins une langue:');
    Array.from(allMissingKeys).sort().forEach((key, index) => {
        console.log(`  ${index + 1}. "${key}"`);
    });
} else {
    console.log('🎉 Toutes les clés de traduction sont présentes dans toutes les langues !');
}

// Vérifier aussi les autres pages de connexion potentielles
const otherLoginPages = [
    'src/pages/LoginPage.tsx',
    'src/pages/LoginPageNew.tsx'
];

console.log('\n🔍 Vérification des autres pages de connexion...');
otherLoginPages.forEach(pagePath => {
    if (fs.existsSync(pagePath)) {
        console.log(`\n📄 ${pagePath}:`);
        const content = fs.readFileSync(pagePath, 'utf8');
        const pageMatches = [...content.matchAll(translationKeyRegex)];
        const pageKeys = [...new Set(pageMatches.map(match => match[1]))];

        console.log(`  📊 ${pageKeys.length} clés trouvées`);
        if (pageKeys.length > 0) {
            pageKeys.sort().forEach(key => {
                console.log(`    • ${key}`);
            });
        }
    } else {
        console.log(`  ⚠️ ${pagePath} n'existe pas`);
    }
});

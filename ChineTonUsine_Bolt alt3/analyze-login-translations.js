// Script pour analyser les clés de traduction dans UniversalLoginPage
import fs from 'fs';
import path from 'path';

console.log('🔍 Analyse des clés de traduction dans UniversalLoginPage...\n');

// Lire le fichier UniversalLoginPage
const loginPagePath = 'src/pages/UniversalLoginPage.tsx';
const loginPageContent = fs.readFileSync(loginPagePath, 'utf8');

// Extraire toutes les clés t('...') du fichier
const translationKeyRegex = /t\(['"`]([^'"`]+)['"`]\)/g;
const matches = [...loginPageContent.matchAll(translationKeyRegex)];

const extractedKeys = [...new Set(matches.map(match => match[1]))];

console.log('📝 Clés de traduction trouvées dans UniversalLoginPage:');
extractedKeys.forEach((key, index) => {
    console.log(`  ${index + 1}. ${key}`);
});

console.log(`\n📊 Total: ${extractedKeys.length} clés de traduction uniques\n`);

// Vérifier chaque langue
const languages = ['fr', 'en', 'es', 'ar', 'zh', 'pt', 'nl'];

languages.forEach(lang => {
    const filePath = path.join('src/locales', `${lang}.json`);

    try {
        const fileContent = fs.readFileSync(filePath, 'utf8');
        const data = JSON.parse(fileContent);

        console.log(`🔤 Vérification de ${lang}.json:`);

        const missingKeys = [];
        const presentKeys = [];

        extractedKeys.forEach(key => {
            if (data.translation[key]) {
                presentKeys.push(key);
            } else {
                missingKeys.push(key);
            }
        });

        if (missingKeys.length > 0) {
            console.log(`  ❌ ${missingKeys.length} clés manquantes:`);
            missingKeys.forEach(key => {
                console.log(`    • ${key}`);
            });
        } else {
            console.log(`  ✅ Toutes les clés sont présentes`);
        }

        console.log(`  📈 ${presentKeys.length}/${extractedKeys.length} clés trouvées\n`);

    } catch (error) {
        console.error(`❌ Erreur pour ${lang}.json:`, error.message);
    }
});

console.log('🎯 Clés spécifiques à ajouter si manquantes:');
extractedKeys.forEach(key => {
    console.log(`"${key}": "À traduire",`);
});

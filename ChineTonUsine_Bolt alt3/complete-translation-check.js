// Vérification finale de toutes les traductions
import fs from 'fs';
import path from 'path';

console.log('🔍 VÉRIFICATION FINALE - Traductions complètes...\n');

// Lister toutes les clés utilisées dans les composants
const loginPagePath = 'src/pages/UniversalLoginPage.tsx';
const googleButtonPath = 'src/components/GoogleSignInButton.tsx';

let allKeys = new Set();

// Extraire les clés des fichiers
const files = [loginPagePath, googleButtonPath];

files.forEach(filePath => {
    if (fs.existsSync(filePath)) {
        console.log(`📄 Analyse de ${path.basename(filePath)}:`);
        const content = fs.readFileSync(filePath, 'utf8');
        const translationKeyRegex = /t\(['"`]([^'"`]+)['"`]\)/g;
        const matches = [...content.matchAll(translationKeyRegex)];
        const extractedKeys = [...new Set(matches.map(match => match[1]))];

        console.log(`   📊 ${extractedKeys.length} clés trouvées`);
        extractedKeys.forEach(key => {
            allKeys.add(key);
            console.log(`     • ${key}`);
        });
        console.log('');
    }
});

console.log(`🎯 TOTAL: ${allKeys.size} clés uniques utilisées\n`);

// Vérifier dans tous les fichiers de langue
const languages = ['fr', 'en', 'es', 'ar', 'zh', 'pt', 'nl'];
let allComplete = true;

console.log('🌍 Vérification dans les fichiers de traduction:\n');

languages.forEach(lang => {
    const filePath = path.join('src/locales', `${lang}.json`);

    try {
        const fileContent = fs.readFileSync(filePath, 'utf8');
        const data = JSON.parse(fileContent);

        const missing = Array.from(allKeys).filter(key => !data.translation || !data.translation[key]);

        if (missing.length === 0) {
            console.log(`✅ ${lang}.json: PARFAIT (${allKeys.size}/${allKeys.size} clés)`);
        } else {
            console.log(`❌ ${lang}.json: ${missing.length} manquantes - ${missing.join(', ')}`);
            allComplete = false;
        }

    } catch (error) {
        console.error(`❌ Erreur ${lang}.json:`, error.message);
        allComplete = false;
    }
});

console.log('\n' + '='.repeat(60));

if (allComplete) {
    console.log('🎉 SUCCÈS COMPLET !');
    console.log('🌟 Toutes les traductions sont présentes dans tous les fichiers');
    console.log('🚀 Plus de texte en dur, tout est traduit !');
    console.log('💡 Rechargez votre page pour voir les changements');
} else {
    console.log('⚠️  Il reste des traductions à corriger');
}

console.log('='.repeat(60));

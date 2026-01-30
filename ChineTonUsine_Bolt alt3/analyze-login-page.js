// Script pour analyser spécifiquement LoginPage.tsx
import fs from 'fs';
import path from 'path';

console.log('🔍 Analyse spécifique de LoginPage.tsx...\n');

const loginPagePath = 'src/pages/LoginPage.tsx';

if (!fs.existsSync(loginPagePath)) {
    console.error('❌ Fichier LoginPage.tsx non trouvé');
    process.exit(1);
}

const content = fs.readFileSync(loginPagePath, 'utf8');

// Extraire les clés de traduction
const translationKeyRegex = /t\(['"`]([^'"`]+)['"`]\)/g;
const matches = [...content.matchAll(translationKeyRegex)];
const extractedKeys = [...new Set(matches.map(match => match[1]))];

console.log('📝 Clés dans LoginPage.tsx:');
extractedKeys.sort().forEach((key, index) => {
    console.log(`  ${index + 1}. ${key}`);
});

console.log(`\n📊 Total: ${extractedKeys.length} clés\n`);

// Vérifier les traductions manquantes
const languages = ['fr', 'en', 'es', 'ar', 'zh', 'pt', 'nl'];
const missingByLanguage = {};
let globalMissingKeys = new Set();

languages.forEach(lang => {
    const filePath = path.join('src/locales', `${lang}.json`);

    try {
        const fileContent = fs.readFileSync(filePath, 'utf8');
        const data = JSON.parse(fileContent);

        const missing = extractedKeys.filter(key => !data.translation || !data.translation[key]);
        missingByLanguage[lang] = missing;

        missing.forEach(key => globalMissingKeys.add(key));

        console.log(`🏷️  ${lang}.json: ${extractedKeys.length - missing.length}/${extractedKeys.length} présentes`);
        if (missing.length > 0) {
            missing.forEach(key => console.log(`    ❌ ${key}`));
        }
        console.log('');

    } catch (error) {
        console.error(`❌ Erreur pour ${lang}.json:`, error.message);
    }
});

// Suggestions de traductions pour les clés manquantes
if (globalMissingKeys.size > 0) {
    console.log('🎯 Traductions suggérées pour les clés manquantes:\n');

    const suggestionsFr = {
        'accountType': 'Type de compte',
        'agreementSuffix': '.',
        'andOur': 'et notre',
        'emailPlaceholder': 'votre@email.com',
        'forgotPassword': 'Mot de passe oublié ?',
        'googleLoginError': 'Erreur de connexion Google',
        'login': 'Connexion',
        'loginDescription': 'Connectez-vous à votre compte',
        'passwordPlaceholder': '••••••••',
        'rememberMe': 'Se souvenir de moi',
        'role.customer': 'Client',
        'role.sourcer': 'Sourceur',
        'role.supplier': 'Fournisseur',
        'signInWithGoogle': 'Se connecter avec Google',
        'termsOfUse': 'Conditions d\'utilisation'
    };

    Array.from(globalMissingKeys).sort().forEach(key => {
        console.log(`"${key}": "${suggestionsFr[key] || 'À traduire'}",`);
    });
}

// Vérifier si cette page est actuellement utilisée dans le routage
console.log('\n🔍 Vérification du routage...');
const appFiles = ['src/App.tsx', 'src/routes/index.tsx', 'src/routes/routes.tsx'];

appFiles.forEach(filePath => {
    if (fs.existsSync(filePath)) {
        const appContent = fs.readFileSync(filePath, 'utf8');
        if (appContent.includes('LoginPage')) {
            console.log(`✅ LoginPage référencé dans ${filePath}`);
        }
    }
});

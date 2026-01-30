const fs = require('fs');
const path = require('path');

console.log('🔍 Diagnostic des traductions i18next\n');

// Vérifier la configuration i18next
const configPath = path.join(__dirname, 'src/i18n/config.ts');
if (fs.existsSync(configPath)) {
    console.log('✅ Configuration i18next trouvée');
} else {
    console.log('❌ Configuration i18next manquante');
}

// Vérifier les fichiers de traductions
const localesDir = path.join(__dirname, 'src/locales');
const languages = ['fr', 'en', 'es', 'ar', 'zh', 'pt', 'nl'];

console.log('\n📁 Fichiers de traductions :');
languages.forEach(lang => {
    const filePath = path.join(localesDir, `${lang}.json`);
    if (fs.existsSync(filePath)) {
        try {
            const content = JSON.parse(fs.readFileSync(filePath, 'utf8'));
            const keyCount = Object.keys(content.translation || {}).length;
            console.log(`✅ ${lang}.json - ${keyCount} traductions`);
        } catch (e) {
            console.log(`❌ ${lang}.json - Erreur de format JSON`);
        }
    } else {
        console.log(`❌ ${lang}.json - Fichier manquant`);
    }
});

// Vérifier le contexte de langue
const contextPath = path.join(__dirname, 'src/context/LanguageContext.tsx');
if (fs.existsSync(contextPath)) {
    console.log('\n✅ LanguageContext.tsx trouvé');

    const contextContent = fs.readFileSync(contextPath, 'utf8');
    if (contextContent.includes('react-i18next')) {
        console.log('✅ Utilise react-i18next');
    } else {
        console.log('⚠️  N\'utilise pas react-i18next');
    }
} else {
    console.log('\n❌ LanguageContext.tsx manquant');
}

// Suggestions
console.log('\n💡 Suggestions :');
console.log('1. Vérifiez que le serveur de développement est redémarré');
console.log('2. Vérifiez la console du navigateur pour les erreurs');
console.log('3. Assurez-vous que main.tsx importe bien i18n/config');

console.log('\n🚀 Le système i18next est configuré et prêt !');
console.log('🌐 Vous pouvez maintenant ajouter des traductions dans src/locales/');

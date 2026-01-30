const fs = require('fs');

// Nouvelle traduction pour le message de bienvenue
const welcomeTranslations = {
    fr: { 'bienvenue.administrateur': 'Bienvenue, {{name}}' },
    en: { 'bienvenue.administrateur': 'Welcome, {{name}}' },
    es: { 'bienvenue.administrateur': 'Bienvenido, {{name}}' },
    ar: { 'bienvenue.administrateur': 'مرحباً، {{name}}' },
    zh: { 'bienvenue.administrateur': '欢迎，{{name}}' },
    pt: { 'bienvenue.administrateur': 'Bem-vindo, {{name}}' },
    nl: { 'bienvenue.administrateur': 'Welkom, {{name}}' }
};

const languages = ['fr', 'en', 'es', 'ar', 'zh', 'pt', 'nl'];

console.log('🚀 Ajout de la traduction pour le message de bienvenue...');

languages.forEach(lang => {
    const filePath = `C:/Users/Mon PC/Desktop/ChineTonUsine_Bolt alt3/src/locales/${lang}.json`;

    try {
        const content = JSON.parse(fs.readFileSync(filePath, 'utf8'));
        Object.assign(content.translation, welcomeTranslations[lang]);
        fs.writeFileSync(filePath, JSON.stringify(content, null, 4), 'utf8');
        console.log(`✅ ${lang}.json mis à jour`);
    } catch (error) {
        console.error(`❌ Erreur avec ${lang}.json:`, error.message);
    }
});

console.log('🎉 Message de bienvenue ajouté !');

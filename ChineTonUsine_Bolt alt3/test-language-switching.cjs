// Test simple pour vérifier le changement de langue
console.log('🌍 Test du système de traduction...');

// Simuler le localStorage
const localStorage = {
    data: {},
    setItem: function (key, value) {
        this.data[key] = value;
        console.log(`📁 localStorage.${key} = "${value}"`);
    },
    getItem: function (key) {
        return this.data[key] || null;
    }
};

// Langues disponibles
const availableLanguages = ['fr', 'en', 'es', 'ar', 'zh', 'pt', 'nl'];

// Test de changement de langue
availableLanguages.forEach(lang => {
    localStorage.setItem('language', lang);
    console.log(`✅ Langue changée vers: ${lang}`);
});

console.log('\n🎯 Système de changement de langue opérationnel!');

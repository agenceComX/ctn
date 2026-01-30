// Script pour tester les traductions sur la page de connexion active
console.log('🧪 Test des traductions en cours...');

// Fonction pour tester une clé de traduction
function testTranslation(key) {
    if (typeof window !== 'undefined' && window.i18next) {
        const translation = window.i18next.t(key);
        const isValid = translation && translation !== key;
        console.log(`${isValid ? '✅' : '❌'} "${key}": ${translation}`);
        return isValid;
    }
    return false;
}

// Clés utilisées dans UniversalLoginPage
const loginPageKeys = [
    'agreementPrefix',
    'and',
    'email',
    'emptyFields',
    'loggingIn',
    'loginButton',
    'loginError',
    'loginErrorTitle',
    'loginSubtitle',
    'noAccountQuestion',
    'orContinueWith',
    'password',
    'privacyPolicy',
    'registerNow',
    'signIn',
    'signInSubtitle',
    'signUp',
    'termsOfService',
    'welcomeBack'
];

console.log('📋 Test des clés de la page de connexion:');
let failedCount = 0;

loginPageKeys.forEach(key => {
    if (!testTranslation(key)) {
        failedCount++;
    }
});

console.log(`\n📊 Résultat: ${loginPageKeys.length - failedCount}/${loginPageKeys.length} traductions valides`);

if (failedCount === 0) {
    console.log('🎉 Toutes les traductions fonctionnent correctement !');
} else {
    console.log(`⚠️ ${failedCount} traductions posent problème`);
}

// Vérifier la langue actuelle
if (typeof window !== 'undefined' && window.i18next) {
    console.log(`🌐 Langue actuelle: ${window.i18next.language}`);
    console.log(`📦 Langues disponibles: ${Object.keys(window.i18next.options.resources).join(', ')}`);
}

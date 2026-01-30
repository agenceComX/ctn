/**
 * Script à exécuter dans la console du navigateur (F12)
 * pour forcer le rechargement des traductions françaises
 */

console.log('🇫🇷 Forçage des traductions françaises...');

// Nettoyer le localStorage
localStorage.setItem('language', 'fr');
localStorage.removeItem('i18nextLng');

// Si i18next est disponible, changer la langue
if (window.i18next) {
    window.i18next.changeLanguage('fr').then(() => {
        console.log('✅ Langue changée en français');
        window.location.reload();
    });
} else {
    console.log('⚠️ i18next pas encore disponible, rechargement de la page...');
    window.location.reload();
}

console.log('📋 Instructions:');
console.log('1. Copier tout ce script');
console.log('2. Ouvrir la console du navigateur (F12)');
console.log('3. Coller et exécuter');
console.log('4. La page va se recharger avec les traductions françaises');

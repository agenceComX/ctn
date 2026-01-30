// Script pour nettoyer le cache i18n du navigateur
// À exécuter dans la console du navigateur

console.log('🧹 Nettoyage du cache i18n...');

// Vider le localStorage
localStorage.clear();
console.log('✅ localStorage vidé');

// Vider le sessionStorage
sessionStorage.clear();
console.log('✅ sessionStorage vidé');

// Forcer le rechargement de la page
console.log('🔄 Rechargement de la page...');
window.location.reload(true);

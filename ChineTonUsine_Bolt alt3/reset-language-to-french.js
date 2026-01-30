#!/usr/bin/env node

/**
 * Script pour forcer la langue française par défaut
 * Utile si l'interface s'affiche dans une mauvaise langue
 */

console.log('🇫🇷 Réinitialisation de la langue française...');

// Simulation de localStorage reset (à exécuter dans le navigateur)
const browserScript = `
// À exécuter dans la console du navigateur
localStorage.setItem('language', 'fr');
localStorage.removeItem('i18nextLng');
window.location.reload();
console.log('✅ Langue réinitialisée au français');
`;

console.log('\n📝 Pour forcer le français dans le navigateur, exécutez ce script dans la console :');
console.log(browserScript);

console.log('\n🔧 Configuration i18n forcée au français dans config.ts');
console.log('✅ Redémarrez le serveur de développement si nécessaire');

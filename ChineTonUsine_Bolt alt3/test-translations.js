#!/usr/bin/env node

/**
 * Script de test des traductions i18n
 * À exécuter dans la console du navigateur pour diagnostiquer les problèmes
 */

const testTranslations = () => {
    console.log('🧪 Test des traductions i18n...');

    // Test des clés problématiques vues dans l'interface
    const testKeys = [
        'admin.panel',
        'administration',
        'vue.d.ensemble',
        'utilisateurs',
        'total',
        'admins',
        'fournisseurs',
        'clients',
        'actifs'
    ];

    // Vérification si i18n est disponible
    if (typeof window.i18next !== 'undefined') {
        console.log('✅ i18next est disponible');
        console.log('📍 Langue actuelle:', window.i18next.language);
        console.log('📦 Ressources chargées:', Object.keys(window.i18next.options.resources));

        testKeys.forEach(key => {
            const translation = window.i18next.t(key);
            const status = translation === key ? '🔴' : '✅';
            console.log(`${status} "${key}" => "${translation}"`);
        });
    } else {
        console.log('❌ i18next n\'est pas disponible sur window');
    }
};

// Script à coller dans la console du navigateur
console.log(`
📋 Script de test à copier-coller dans la console du navigateur (F12):

testTranslations = ${testTranslations.toString()};
testTranslations();

// Pour forcer le français:
localStorage.setItem('language', 'fr');
window.location.reload();
`);

export default testTranslations;

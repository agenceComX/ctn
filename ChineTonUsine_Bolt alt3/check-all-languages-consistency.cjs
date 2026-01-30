const fs = require('fs');
const path = require('path');

// Script pour vérifier la cohérence des traductions entre toutes les langues
function checkAllLanguagesConsistency() {
    console.log('🌍 VÉRIFICATION DE COHÉRENCE MULTILINGUE');
    console.log('='.repeat(50));

    const languages = ['fr', 'en', 'es', 'ar', 'zh', 'pt', 'nl'];
    const requiredKeys = [
        'filtres', 'contacter', 'catgorie', 'min', 'max', 'vrifi',
        'quantit', 'aucun.produit.trouv', 'effacer.les.filtres',
        'prix.unitaire', 'moq', 'voir.dtails', 'ajouter.au.devis'
    ];

    const results = {};

    // Charger tous les fichiers de langue
    languages.forEach(lang => {
        const filePath = path.join(__dirname, 'src', 'locales', `${lang}.json`);
        try {
            const content = JSON.parse(fs.readFileSync(filePath, 'utf8'));
            results[lang] = {
                loaded: true,
                content: content.translation || {},
                totalKeys: Object.keys(content.translation || {}).length
            };
        } catch (error) {
            results[lang] = {
                loaded: false,
                error: error.message,
                content: {},
                totalKeys: 0
            };
        }
    });

    console.log('📂 STATUT DE CHARGEMENT:');
    languages.forEach(lang => {
        const result = results[lang];
        if (result.loaded) {
            console.log(`✅ ${lang.toUpperCase()}: ${result.totalKeys} clés`);
        } else {
            console.log(`❌ ${lang.toUpperCase()}: ${result.error}`);
        }
    });

    console.log('\n🔍 VÉRIFICATION DES CLÉS CRITIQUES:');

    const keyReport = {};
    requiredKeys.forEach(key => {
        keyReport[key] = {
            found: [],
            missing: []
        };

        languages.forEach(lang => {
            if (results[lang].loaded) {
                if (results[lang].content[key]) {
                    keyReport[key].found.push(lang);
                } else {
                    keyReport[key].missing.push(lang);
                }
            }
        });
    });

    // Affichage des résultats
    requiredKeys.forEach(key => {
        const report = keyReport[key];
        const coverage = report.found.length;
        const total = languages.length;
        const percentage = Math.round((coverage / total) * 100);

        console.log(`\n📋 "${key}":`);
        console.log(`   Couverture: ${coverage}/${total} (${percentage}%)`);

        if (report.found.length > 0) {
            console.log(`   ✅ Présent: ${report.found.join(', ')}`);
        }

        if (report.missing.length > 0) {
            console.log(`   ❌ Manquant: ${report.missing.join(', ')}`);
        }
    });

    // Résumé global
    console.log('\n📊 RÉSUMÉ GLOBAL:');
    const completedKeys = requiredKeys.filter(key => keyReport[key].missing.length === 0);
    const partialKeys = requiredKeys.filter(key => keyReport[key].missing.length > 0 && keyReport[key].found.length > 0);
    const missingKeys = requiredKeys.filter(key => keyReport[key].found.length === 0);

    console.log(`- Clés complètes (100%): ${completedKeys.length}/${requiredKeys.length}`);
    console.log(`- Clés partielles: ${partialKeys.length}`);
    console.log(`- Clés manquantes partout: ${missingKeys.length}`);

    if (completedKeys.length === requiredKeys.length) {
        console.log('\n🎉 EXCELLENT! Toutes les clés critiques sont présentes dans toutes les langues!');
    } else if (partialKeys.length === 0 && missingKeys.length === 0) {
        console.log('\n✅ TRÈS BON! Traductions cohérentes mais quelques optimisations possibles');
    } else {
        console.log('\n⚠️ AMÉLIORATION NÉCESSAIRE: Certaines clés manquent dans certaines langues');
    }

    // Score global
    const totalChecks = requiredKeys.length * languages.length;
    const successfulChecks = requiredKeys.reduce((sum, key) => sum + keyReport[key].found.length, 0);
    const globalScore = Math.round((successfulChecks / totalChecks) * 100);

    console.log(`\n🎯 Score de cohérence global: ${globalScore}/100`);

    return {
        keyReport,
        globalScore,
        completedKeys: completedKeys.length,
        totalKeys: requiredKeys.length
    };
}

// Exécuter la vérification
checkAllLanguagesConsistency();

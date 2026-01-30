#!/usr/bin/env node

// Script pour analyser les clés de traduction manquantes dans les pages produits

const fs = require('fs');
const path = require('path');

// Toutes les clés trouvées dans les pages produits (d'après l'analyse grep)
const keysFoundInCode = [
    // ProductsPageB2B.tsx
    'erreur', 'ressayer', 'filtres', 'catgorie', 'min', 'max', 'vrifi', 'quantit', 'total', 'contacter',
    'aucun.produit.trouv', 'effacer.les.filtres', 'prix.unitaire', 'moq', 'voir.dtails', 'ajouter.au.devis',
    
    // ProductDetailPageB2B.tsx
    'produit.non.trouv', 'retour.aux.produits', 'ajoute.au.devis.message', 'unite', 'repond.en',
    'couleur', 'taille', 'materiau', 'quantite.moq', 'stock', 'disponibles', 'prix.total',
    'reduction.de', 'appliquee', 'par.unite', 'livraison.estimee', 'jours', 'semaines',
    'deja.dans.devis', 'retire.des.favoris', 'ajoute.aux.favoris', 'ajoute', 'favoris',
    'description.detaillee', 'specifications.techniques', 'caracteristiques', 'produits.similaires',
    'contacter.le.fournisseur', 'votre.message', 'bonjour.je.suis.intress.par.ce.produit',
    'quantit.souhaite', 'envoyer.le.message',
    
    // ProductDetailPage.tsx
    'caractristiques.principales', 'voir.fournisseur', 'produit.certifi', 'spcifications.techniques',
    
    // ProductsPagePlaceholder.tsx
    'nouvelle.page.produits', 'catalogue.personnalis', 'recherche.avance', 'interface.moderne', 'exprience.utilisateur',
    
    // ProductsPageB2B_OLD.tsx
    'erreur.de.chargement', 'rinitialiser', 'aperu.rapide', 'fermer.chap', 'variantes.disponibles',
    'description', 'caractristiques',
    
    // ProductionLoginPage.tsx
    'connexion.scurise', 'adresse.email', 'votreemailcom', 'mot.de.passe', 'votre.mot.de.passe',
    'erreur.de.connexion', 'connexion.russie', 'se.connecter', 'scurit.renforce',
    
    // ProductPage.tsx (clés en anglais - peuvent être ignorées car page différente)
    'notFoundTitle', 'backToSearch', 'sampleRequestPrefix', 'backToResults', 'ce', 'category',
    'unit', 'description', 'contactSupplier', 'requestSample', 'removeFromFavorites', 'addToFavorites',
    'minOrderQuantity', 'units', 'supplier', 'certifications', 'ceCertified', 'notCeCertified',
    'specifications', 'specs.brand', 'specs.origin', 'specs.style', 'specs.modelNumber', 'specs.application', 'specs.material'
];

// Chemins vers les fichiers de traduction
const translationFiles = [
    'src/locales/fr.json',
    'src/locales/en.json', 
    'src/locales/es.json',
    'src/locales/ar.json',
    'src/locales/zh.json',
    'src/locales/pt.json',
    'src/locales/nl.json'
];

console.log('🔍 ANALYSE DES CLÉS DE TRADUCTION MANQUANTES DANS LES PAGES PRODUITS');
console.log('=====================================\n');

console.log(`📊 Total des clés trouvées dans le code: ${keysFoundInCode.length}`);
console.log(`🗂️ Fichiers de traduction à vérifier: ${translationFiles.length}`);
console.log('\n');

const missingKeysReport = {};
const workspaceRoot = 'c:\\Users\\Mon PC\\Desktop\\ChineTonUsine_Bolt alt3\\';

for (const filePath of translationFiles) {
    const fullPath = path.join(workspaceRoot, filePath);
    const langCode = path.basename(filePath, '.json');
    
    console.log(`\n📋 Analyse de ${langCode.toUpperCase()} (${filePath})`);
    console.log('─'.repeat(50));
    
    if (!fs.existsSync(fullPath)) {
        console.log(`❌ Fichier non trouvé: ${fullPath}`);
        missingKeysReport[langCode] = { fileExists: false, missingKeys: keysFoundInCode };
        continue;
    }
    
    try {
        const content = fs.readFileSync(fullPath, 'utf8');
        const translations = JSON.parse(content);
        const translationKeys = translations.translation || {};
        
        const missingKeys = [];
        const presentKeys = [];
        
        for (const key of keysFoundInCode) {
            if (translationKeys.hasOwnProperty(key)) {
                presentKeys.push(key);
            } else {
                missingKeys.push(key);
            }
        }
        
        console.log(`✅ Clés présentes: ${presentKeys.length}`);
        console.log(`❌ Clés manquantes: ${missingKeys.length}`);
        
        if (missingKeys.length > 0) {
            console.log('\n🚨 CLÉS MANQUANTES:');
            missingKeys.forEach((key, index) => {
                console.log(`   ${index + 1}. "${key}"`);
            });
        }
        
        missingKeysReport[langCode] = {
            fileExists: true,
            totalKeys: keysFoundInCode.length,
            presentKeys: presentKeys.length,
            missingKeys: missingKeys,
            missingCount: missingKeys.length
        };
        
    } catch (error) {
        console.log(`❌ Erreur lors de la lecture de ${filePath}: ${error.message}`);
        missingKeysReport[langCode] = { fileExists: false, error: error.message, missingKeys: keysFoundInCode };
    }
}

// Résumé final
console.log('\n\n📊 RÉSUMÉ GLOBAL');
console.log('=====================================');

let totalMissing = 0;
const commonMissingKeys = new Set();

for (const [lang, report] of Object.entries(missingKeysReport)) {
    if (report.fileExists) {
        console.log(`${lang.toUpperCase()}: ${report.missingCount}/${report.totalKeys} manquantes`);
        totalMissing += report.missingCount;
        
        if (report.missingKeys) {
            report.missingKeys.forEach(key => commonMissingKeys.add(key));
        }
    } else {
        console.log(`${lang.toUpperCase()}: FICHIER MANQUANT`);
    }
}

console.log(`\n📈 Moyenne de clés manquantes par langue: ${(totalMissing / translationFiles.length).toFixed(1)}`);

if (commonMissingKeys.size > 0) {
    console.log(`\n🔧 CLÉS LES PLUS SOUVENT MANQUANTES (${commonMissingKeys.size}):`);
    Array.from(commonMissingKeys).slice(0, 20).forEach((key, index) => {
        console.log(`   ${index + 1}. "${key}"`);
    });
}

console.log('\n✨ RECOMMANDATIONS:');
console.log('1. Créer un script pour ajouter automatiquement les clés manquantes');
console.log('2. Prioriser les clés les plus utilisées dans ProductDetailPageB2B et ProductsPageB2B');
console.log('3. Vérifier la cohérence des traductions entre les langues');
console.log('4. Considérer l\'utilisation de namespaces pour organiser les clés');

// Sauvegarder le rapport
const reportPath = path.join(workspaceRoot, 'RAPPORT_CLES_MANQUANTES_PRODUITS.json');
fs.writeFileSync(reportPath, JSON.stringify(missingKeysReport, null, 2));
console.log(`\n💾 Rapport détaillé sauvegardé dans: RAPPORT_CLES_MANQUANTES_PRODUITS.json`);

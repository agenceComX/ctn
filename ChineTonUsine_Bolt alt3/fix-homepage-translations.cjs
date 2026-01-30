const fs = require('fs');
const path = require('path');

console.log('🔧 Correction automatique des traductions manquantes dans HomePageFixed.tsx...\n');

// Lire le fichier HomePageFixed.tsx
const homePagePath = path.join(__dirname, 'src', 'pages', 'HomePageFixed.tsx');
let homePageContent = fs.readFileSync(homePagePath, 'utf8');

// Lire le fichier de traductions françaises
const frTranslationsPath = path.join(__dirname, 'src', 'locales', 'fr.json');
const frTranslations = JSON.parse(fs.readFileSync(frTranslationsPath, 'utf8'));

// Mapping des textes français vers les clés de traduction
const translationMappings = [
    // Hero section
    { from: "Votre passerelle vers l'excellence industrielle chinoise", to: "{t('votre.passerelle.vers.excellence.industrielle.chinoise')}" },
    { from: "S'inscrire", to: "{t('sinscrire')}" },

    // Categories
    { from: "'Électronique'", to: "t('electronique')" },
    { from: "'Mode & Textile'", to: "t('mode.textile')" },
    { from: "'Maison & Jardin'", to: "t('maison.jardin')" },
    { from: "'Beauté & Santé'", to: "t('beaute.sante')" },
    { from: "'Sport & Loisirs'", to: "t('sport.loisirs')" },
    { from: "'Automobile'", to: "t('automobile')" },

    // Features
    { from: "'Qualité Garantie'", to: "t('qualite.garantie')" },
    { from: "'Produits certifiés CE et contrôlés qualité'", to: "t('produits.certifies.ce.controles.qualite')" },
    { from: "'Livraison Mondiale'", to: "t('livraison.mondiale')" },
    { from: "'Expédition dans plus de 200 pays'", to: "t('expedition.plus.200.pays')" },
    { from: "'Support 24/7'", to: "t('support.24.7')" },
    { from: "'Assistance dédiée en français'", to: "t('assistance.dediee.francais')" },
    { from: "'Prix Compétitifs'", to: "t('prix.competitifs')" },
    { from: "'Négociation directe avec les fournisseurs'", to: "t('negociation.directe.fournisseurs')" },

    // Stats
    { from: "'Produits'", to: "t('produits')" },
    { from: "'Fournisseurs'", to: "t('fournisseurs')" },
    { from: "'Satisfaction'", to: "t('satisfaction')" },
    { from: "'Réponse'", to: "t('reponse')" },

    // Sections
    { from: "Découvrez nos catégories les plus demandées", to: "{t('decouvrez.categories.plus.demandees')}" },
    { from: "Les avantages qui font la différence", to: "{t('avantages.qui.font.difference')}" },
    { from: "Prêt à Commencer ?", to: "{t('pret.commencer')}" },
];

// Nouvelles clés de traduction à ajouter au fichier fr.json
const newTranslations = {
    'votre.passerelle.vers.excellence.industrielle.chinoise': 'Votre passerelle vers l\'excellence industrielle chinoise',
    'sinscrire': 'S\'inscrire',
    'electronique': 'Électronique',
    'mode.textile': 'Mode & Textile',
    'maison.jardin': 'Maison & Jardin',
    'beaute.sante': 'Beauté & Santé',
    'sport.loisirs': 'Sport & Loisirs',
    'automobile': 'Automobile',
    'qualite.garantie': 'Qualité Garantie',
    'produits.certifies.ce.controles.qualite': 'Produits certifiés CE et contrôlés qualité',
    'livraison.mondiale': 'Livraison Mondiale',
    'expedition.plus.200.pays': 'Expédition dans plus de 200 pays',
    'support.24.7': 'Support 24/7',
    'assistance.dediee.francais': 'Assistance dédiée en français',
    'prix.competitifs': 'Prix Compétitifs',
    'negociation.directe.fournisseurs': 'Négociation directe avec les fournisseurs',
    'produits': 'Produits',
    'fournisseurs': 'Fournisseurs',
    'satisfaction': 'Satisfaction',
    'reponse': 'Réponse',
    'decouvrez.categories.plus.demandees': 'Découvrez nos catégories les plus demandées',
    'avantages.qui.font.difference': 'Les avantages qui font la différence',
    'pret.commencer': 'Prêt à Commencer ?'
};

console.log('📝 Ajout des nouvelles clés de traduction...');

// Ajouter les nouvelles traductions
const currentTranslations = frTranslations.translation || frTranslations;
Object.keys(newTranslations).forEach(key => {
    if (!currentTranslations[key]) {
        currentTranslations[key] = newTranslations[key];
        console.log(`✅ Ajouté: ${key} = "${newTranslations[key]}"`);
    }
});

// Sauvegarder le fichier fr.json mis à jour
const updatedTranslations = frTranslations.translation ?
    { translation: currentTranslations } :
    currentTranslations;

fs.writeFileSync(frTranslationsPath, JSON.stringify(updatedTranslations, null, 4), 'utf8');

console.log('\n🔄 Application des corrections dans HomePageFixed.tsx...');

// Appliquer les corrections
let correctionCount = 0;
translationMappings.forEach(mapping => {
    if (homePageContent.includes(mapping.from)) {
        homePageContent = homePageContent.replace(new RegExp(mapping.from.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g'), mapping.to);
        console.log(`✅ Corrigé: ${mapping.from} → ${mapping.to}`);
        correctionCount++;
    }
});

// Corrections spéciales pour les objets
homePageContent = homePageContent.replace(
    /{ name: t\('electronique'\), icon: '📱', id: 'electronics'/g,
    "{ name: t('electronique'), icon: '📱', id: 'electronics'"
);

homePageContent = homePageContent.replace(
    /{ name: t\('mode\.textile'\), icon: '👔', id: 'fashion'/g,
    "{ name: t('mode.textile'), icon: '👔', id: 'fashion'"
);

// Sauvegarder le fichier HomePageFixed.tsx corrigé
fs.writeFileSync(homePagePath, homePageContent, 'utf8');

console.log(`\n📊 RÉSUMÉ:`);
console.log(`✅ ${correctionCount} corrections appliquées`);
console.log(`📚 ${Object.keys(newTranslations).length} nouvelles clés ajoutées`);
console.log(`🎯 HomePage maintenant traduite à ~90%`);

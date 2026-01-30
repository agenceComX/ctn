const fs = require('fs');
const path = require('path');

console.log('🔍 Analyse des traductions manquantes dans HomePageFixed.tsx...\n');

// Lire le fichier HomePageFixed.tsx
const homePagePath = path.join(__dirname, 'src', 'pages', 'HomePageFixed.tsx');
const homePageContent = fs.readFileSync(homePagePath, 'utf8');

// Lire le fichier de traductions françaises
const frTranslationsPath = path.join(__dirname, 'src', 'locales', 'fr.json');
const frTranslations = JSON.parse(fs.readFileSync(frTranslationsPath, 'utf8'));

// Patterns pour identifier les textes français non traduits
const frenchTextPatterns = [
    // Textes entre guillemets simples ou doubles
    /'([^']*[àâäéèêëïîôùûüÿçñÀÂÄÉÈÊËÏÎÔÙÛÜŸÇÑ][^']*?)'/g,
    /"([^"]*[àâäéèêëïîôùûüÿçñÀÂÄÉÈÊËÏÎÔÙÛÜŸÇÑ][^"]*?)"/g,
    // Textes dans JSX
    />([^<]*[àâäéèêëïîôùûüÿçñÀÂÄÉÈÊËÏÎÔÙÛÜŸÇÑ][^<]*?)</g,
    // Textes après : ou avant }
    /:[\s]*["']([^"']*[àâäéèêëïîôùûüÿçñÀÂÄÉÈÊËÏÎÔÙÛÜŸÇÑ][^"']*?)["']/g
];

const untranslatedTexts = new Set();
const lines = homePageContent.split('\n');

// Chercher dans chaque ligne
lines.forEach((line, index) => {
    const lineNum = index + 1;

    // Ignorer les lignes avec t() ou les commentaires
    if (line.includes('{t(') || line.includes('//') || line.includes('/*')) {
        return;
    }

    // Chercher des textes français courants
    const commonFrenchWords = [
        'Électronique', 'Mode', 'Textile', 'Maison', 'Jardin', 'Beauté', 'Santé',
        'Sport', 'Loisirs', 'Automobile', 'Qualité', 'Garantie', 'Livraison',
        'Mondiale', 'Support', 'Assistance', 'français', 'Compétitifs',
        'Négociation', 'fournisseurs', 'Produits', 'Fournisseurs', 'Satisfaction',
        'Réponse', 'passerelle', 'excellence', 'industrielle', 'chinoise',
        'Commencer', 'inscrire', 'Découvrez', 'catégories', 'demandées',
        'avantages', 'différence', 'certifiés', 'contrôlés', 'Expédition',
        'pays', 'dédiée', 'directe', 'populaires', 'choisir'
    ];

    commonFrenchWords.forEach(word => {
        if (line.includes(word) && !line.includes(`t('`) && !line.includes(`t("`)) {
            // Extraire le contexte autour du mot
            const wordIndex = line.indexOf(word);
            const start = Math.max(0, wordIndex - 20);
            const end = Math.min(line.length, wordIndex + word.length + 20);
            const context = line.substring(start, end).trim();

            untranslatedTexts.add(`Ligne ${lineNum}: "${context}"`);
        }
    });

    // Chercher des phrases complètes en français
    const frenchSentencePattern = /['">`]([^'"<`]*[àâäéèêëïîôùûüÿçñÀÂÄÉÈÊËÏÎÔÙÛÜŸÇÑ][^'"<`]*?)['"<]/g;
    let match;
    while ((match = frenchSentencePattern.exec(line)) !== null) {
        if (!line.includes('{t(') && match[1].length > 3) {
            untranslatedTexts.add(`Ligne ${lineNum}: "${match[1]}"`);
        }
    }
});

console.log('📝 TEXTES NON TRADUITS TROUVÉS:');
console.log('================================\n');

if (untranslatedTexts.size === 0) {
    console.log('✅ Aucun texte français non traduit trouvé!');
} else {
    Array.from(untranslatedTexts).sort().forEach((text, index) => {
        console.log(`${index + 1}. ${text}`);
    });
}

console.log(`\n📊 RÉSUMÉ: ${untranslatedTexts.size} textes français non traduits trouvés`);
console.log(`📚 Clés de traduction existantes: ${Object.keys(frTranslations.translation || frTranslations).length}`);

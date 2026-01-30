const fs = require('fs');

console.log('🔍 DÉTECTION ET CORRECTION DES CLÉS MANQUANTES...\n');

// Lire le fichier français actuel
let content = fs.readFileSync('src/locales/fr.json', 'utf8');
let data = JSON.parse(content);

console.log('❌ Clés manquantes détectées dans votre capture:');
console.log('- catgories.populaires');
console.log('- decouvrez.categories.plus.demandees');
console.log('- electronique, mode.textile, maison.jardin, etc.\n');

// Ajouter les traductions manquantes pour la page d'accueil
const missingTranslations = {
    // Catégories populaires
    "catgories.populaires": "Catégories Populaires",
    "categories.populaires": "Catégories Populaires",
    "decouvrez.categories.plus.demandees": "Découvrez les catégories les plus demandées",

    // Catégories spécifiques
    "electronique": "Électronique",
    "decouvrir.les.produits": "Découvrir les produits",
    "mode.textile": "Mode & Textile",
    "maison.jardin": "Maison & Jardin",
    "beaute.sante": "Beauté & Santé",
    "sport.loisirs": "Sport & Loisirs",
    "automobile": "Automobile",

    // Statistiques de la page d'accueil
    "produits": "produits",
    "fournisseurs": "fournisseurs",
    "satisfaction": "satisfaction",
    "reponse": "réponse",

    // Messages d'accueil
    "rechercher.des.produits": "Rechercher des produits...",
    "tableau.de.bord": "Tableau de Bord",
    "accueil": "Accueil",
    "decouvrir": "Découvrir",
    "conteneurs": "Conteneurs",
    "deconnexion": "Déconnexion",

    // Textes spécifiques vus dans la capture
    "50000": "50,000+",
    "1200": "1,200+",
    "95": "95%",
    "48h": "48h"
};

// Ajouter toutes les traductions manquantes
Object.keys(missingTranslations).forEach(key => {
    data.translation[key] = missingTranslations[key];
    console.log(`✅ Ajouté: ${key} = "${missingTranslations[key]}"`);
});

// Sauvegarder le fichier corrigé
fs.writeFileSync('src/locales/fr.json', JSON.stringify(data, null, 2), 'utf8');

console.log('\n🎉 TOUTES LES CLÉS MANQUANTES AJOUTÉES !');
console.log('\n📝 Traductions ajoutées:');
console.log(`   - catgories.populaires: "${data.translation['catgories.populaires']}"`);
console.log(`   - decouvrez.categories.plus.demandees: "${data.translation['decouvrez.categories.plus.demandees']}"`);
console.log(`   - electronique: "${data.translation.electronique}"`);
console.log(`   - mode.textile: "${data.translation['mode.textile']}"`);

console.log('\n✅ Les clés avec des points ne s\'afficheront plus !');
console.log('🔄 Actualisez votre page: http://localhost:5173');
console.log('\n💡 Astuce: Si d\'autres clés avec des points apparaissent,');
console.log('   copiez-les et je les ajouterai immédiatement !');

const fs = require('fs');
const path = require('path');

console.log('🏠 Ajout des traductions spécifiques à la HomePage...\n');

// Nouvelles traductions pour la HomePage
const homePageTranslations = {
    fr: {
        'chinetonusine': 'Chine Ton Usine',
        'commencer': 'Commencer',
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
        'pret.commencer': 'Prêt à Commencer ?',
        'votre.passerelle.vers.excellence.industrielle.chinoise': 'Votre passerelle vers l\'excellence industrielle chinoise',
        'catgories.populaires': 'Catégories Populaires',
        'dcouvrir.les.produits': 'Découvrir les produits',
        'pourquoi.nous.choisir': 'Pourquoi nous choisir',
        '.nouvelle.interface.en.cours.de.dveloppement': 'Nouvelle interface en cours de développement'
    },
    en: {
        'chinetonusine': 'China Your Factory',
        'commencer': 'Get Started',
        'sinscrire': 'Sign Up',
        'electronique': 'Electronics',
        'mode.textile': 'Fashion & Textiles',
        'maison.jardin': 'Home & Garden',
        'beaute.sante': 'Beauty & Health',
        'sport.loisirs': 'Sports & Leisure',
        'automobile': 'Automotive',
        'qualite.garantie': 'Guaranteed Quality',
        'produits.certifies.ce.controles.qualite': 'CE certified products with quality control',
        'livraison.mondiale': 'Worldwide Delivery',
        'expedition.plus.200.pays': 'Shipping to over 200 countries',
        'support.24.7': '24/7 Support',
        'assistance.dediee.francais': 'Dedicated French assistance',
        'prix.competitifs': 'Competitive Prices',
        'negociation.directe.fournisseurs': 'Direct negotiation with suppliers',
        'produits': 'Products',
        'fournisseurs': 'Suppliers',
        'satisfaction': 'Satisfaction',
        'reponse': 'Response',
        'decouvrez.categories.plus.demandees': 'Discover our most popular categories',
        'avantages.qui.font.difference': 'The advantages that make the difference',
        'pret.commencer': 'Ready to Start?',
        'votre.passerelle.vers.excellence.industrielle.chinoise': 'Your gateway to Chinese industrial excellence',
        'catgories.populaires': 'Popular Categories',
        'dcouvrir.les.produits': 'Discover products',
        'pourquoi.nous.choisir': 'Why choose us',
        '.nouvelle.interface.en.cours.de.dveloppement': 'New interface under development'
    },
    es: {
        'chinetonusine': 'China Tu Fábrica',
        'commencer': 'Empezar',
        'sinscrire': 'Registrarse',
        'electronique': 'Electrónicos',
        'mode.textile': 'Moda y Textiles',
        'maison.jardin': 'Hogar y Jardín',
        'beaute.sante': 'Belleza y Salud',
        'sport.loisirs': 'Deportes y Ocio',
        'automobile': 'Automóvil',
        'qualite.garantie': 'Calidad Garantizada',
        'produits.certifies.ce.controles.qualite': 'Productos certificados CE con control de calidad',
        'livraison.mondiale': 'Entrega Mundial',
        'expedition.plus.200.pays': 'Envío a más de 200 países',
        'support.24.7': 'Soporte 24/7',
        'assistance.dediee.francais': 'Asistencia dedicada en francés',
        'prix.competitifs': 'Precios Competitivos',
        'negociation.directe.fournisseurs': 'Negociación directa con proveedores',
        'produits': 'Productos',
        'fournisseurs': 'Proveedores',
        'satisfaction': 'Satisfacción',
        'reponse': 'Respuesta',
        'decouvrez.categories.plus.demandees': 'Descubre nuestras categorías más populares',
        'avantages.qui.font.difference': 'Las ventajas que marcan la diferencia',
        'pret.commencer': '¿Listo para Empezar?',
        'votre.passerelle.vers.excellence.industrielle.chinoise': 'Su puerta de entrada a la excelencia industrial china',
        'catgories.populaires': 'Categorías Populares',
        'dcouvrir.les.produits': 'Descubrir productos',
        'pourquoi.nous.choisir': '¿Por qué elegirnos?',
        '.nouvelle.interface.en.cours.de.dveloppement': 'Nueva interfaz en desarrollo'
    }
};

// Fonction pour ajouter les traductions à un fichier
function addHomePageTranslations(langCode) {
    const langPath = path.join(__dirname, 'src', 'locales', `${langCode}.json`);

    if (!fs.existsSync(langPath)) {
        console.log(`❌ Fichier ${langCode}.json manquant`);
        return 0;
    }

    const currentFile = JSON.parse(fs.readFileSync(langPath, 'utf8'));
    const currentTranslations = currentFile.translation || {};

    if (!homePageTranslations[langCode]) {
        console.log(`⚠️ ${langCode.toUpperCase()}: Pas de traductions spécifiques définies`);
        return 0;
    }

    let added = 0;
    Object.keys(homePageTranslations[langCode]).forEach(key => {
        if (!currentTranslations[key]) {
            currentTranslations[key] = homePageTranslations[langCode][key];
            added++;
        }
    });

    // Sauvegarder le fichier mis à jour
    const updatedFile = { translation: currentTranslations };
    fs.writeFileSync(langPath, JSON.stringify(updatedFile, null, 4), 'utf8');

    console.log(`✅ ${langCode.toUpperCase()}: ${added} traductions HomePage ajoutées`);
    return added;
}

// Ajouter pour toutes les langues
const languages = ['fr', 'en', 'es', 'ar', 'zh', 'pt', 'nl'];
let totalAdded = 0;

languages.forEach(langCode => {
    totalAdded += addHomePageTranslations(langCode);
});

console.log(`\n📊 RÉSUMÉ:`);
console.log(`✅ Total de ${totalAdded} traductions HomePage ajoutées`);
console.log(`🏠 La HomePage devrait maintenant être complètement traduite!`);

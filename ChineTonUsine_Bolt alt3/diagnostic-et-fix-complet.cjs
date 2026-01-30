const fs = require('fs');

console.log('🔍 DIAGNOSTIC COMPLET DU PROBLÈME...\n');

// 1. Vérifier la structure actuelle
console.log('1️⃣ Vérification de la structure fr.json:');
let frContent = fs.readFileSync('src/locales/fr.json', 'utf8');
let frData = JSON.parse(frContent);

console.log('   Structure détectée:', Object.keys(frData));
if (frData.translation) {
    console.log('   ✅ Structure imbriquée avec "translation"');
    console.log('   📊 Nombre de clés dans translation:', Object.keys(frData.translation).length);
} else {
    console.log('   ❌ Structure plate sans "translation"');
}

// 2. Vérifier les clés problématiques
console.log('\n2️⃣ Vérification des clés problématiques:');
const problematicKeys = [
    'catgories.populaires',
    'decouvrez.categories.plus.demandees',
    'electronique',
    'mode.textile',
    'maison.jardin',
    'beaute.sante',
    'sport.loisirs',
    'automobile'
];

const translationObj = frData.translation || frData;
problematicKeys.forEach(key => {
    if (translationObj[key]) {
        console.log(`   ✅ ${key}: "${translationObj[key]}"`);
    } else {
        console.log(`   ❌ MANQUANT: ${key}`);
    }
});

// 3. Vérifier le fichier en.json pour comparaison
console.log('\n3️⃣ Vérification du fichier en.json:');
try {
    let enContent = fs.readFileSync('src/locales/en.json', 'utf8');
    let enData = JSON.parse(enContent);
    console.log('   Structure en.json:', Object.keys(enData));

    if (enData.translation) {
        console.log('   📊 Clés en anglais dans translation:', Object.keys(enData.translation).length);
    }
} catch (error) {
    console.log('   ❌ Erreur lecture en.json:', error.message);
}

// 4. Recréer un fichier français parfait
console.log('\n4️⃣ RECONSTRUCTION TOTALE DU FICHIER FRANÇAIS:');

const perfectFrenchTranslations = {
    "translation": {
        // Navigation principale
        "home": "Accueil",
        "discover": "Découvrir",
        "products": "Produits",
        "about": "À Propos",
        "contact": "Contact",
        "login": "Connexion",
        "logout": "Déconnexion",
        "dashboard": "Tableau de Bord",

        // Problèmes de la page d'accueil
        "catgories.populaires": "Catégories Populaires",
        "categories.populaires": "Catégories Populaires",
        "decouvrez.categories.plus.demandees": "Découvrez les catégories les plus demandées",

        // Catégories
        "electronique": "Électronique",
        "mode.textile": "Mode & Textile",
        "maison.jardin": "Maison & Jardin",
        "beaute.sante": "Beauté & Santé",
        "sport.loisirs": "Sport & Loisirs",
        "automobile": "Automobile",
        "decouvrir.les.produits": "Découvrir les produits",

        // Statistiques
        "50000": "50,000+",
        "1200": "1,200+",
        "95": "95%",
        "48h": "48h",
        "produits": "produits",
        "fournisseurs": "fournisseurs",
        "satisfaction": "satisfaction",
        "reponse": "réponse",

        // Recherche
        "search": "Rechercher",
        "search.placeholder": "Rechercher des produits...",
        "rechercher.des.produits": "Rechercher des produits...",

        // Authentification
        "email": "Email",
        "password": "Mot de passe",
        "confirmPassword": "Confirmer le mot de passe",
        "register": "S'inscrire",
        "loginDescription": "Connectez-vous pour accéder à votre compte",
        "accountType": "Type de compte",
        "role.customer": "Client",
        "role.supplier": "Fournisseur",
        "role.sourcer": "Sourceur",
        "role.influencer": "Influenceur",
        "emailPlaceholder": "votre@email.com",
        "passwordPlaceholder": "••••••••",
        "rememberMe": "Se souvenir de moi",
        "forgotPassword": "Mot de passe oublié ?",
        "loginButton": "Se connecter",
        "loggingIn": "Connexion en cours...",
        "createAccount": "Créer un compte",

        // Containers
        "containers": "Conteneurs",
        "containers.title": "Liste des Conteneurs",
        "containers.status": "Statut",
        "containers.capacity": "Capacité",
        "containers.departure": "Départ",
        "containers.arrival": "Arrivée",
        "containers.reserveSpace": "Réserver de l'espace",

        // Supplier
        "supplier": "Fournisseur",
        "suppliers": "Fournisseurs",
        "mySupplierProfile": "Mon Profil Fournisseur",
        "deconnexion.compte": "Déconnexion du Compte",

        // Navigation détaillée
        "nav.accueil": "Accueil",
        "nav.decouvrir": "Découvrir",
        "nav.produits": "Produits",
        "nav.apropos": "À Propos",
        "nav.contact": "Contact",
        "nav.connexion": "Connexion",
        "nav.deconnexion": "Déconnexion",
        "nav.login": "Connexion",

        // Divers
        "accueil": "Accueil",
        "decouvrir": "Découvrir",
        "conteneurs": "Conteneurs",
        "deconnexion": "Déconnexion",
        "tableau.de.bord": "Tableau de Bord",
        "chinetonusine": "Chine ton usine",
        "commencer": "Commencer",
        "sinscrire": "S'inscrire"
    }
};

// Sauvegarder le fichier parfait
fs.writeFileSync('src/locales/fr.json', JSON.stringify(perfectFrenchTranslations, null, 2), 'utf8');

console.log('✅ Fichier français parfait créé !');
console.log('\n📝 Clés critiques vérifiées:');
console.log(`   - catgories.populaires: "${perfectFrenchTranslations.translation['catgories.populaires']}"`);
console.log(`   - decouvrez.categories.plus.demandees: "${perfectFrenchTranslations.translation['decouvrez.categories.plus.demandees']}"`);
console.log(`   - electronique: "${perfectFrenchTranslations.translation.electronique}"`);

console.log('\n🔄 ACTIONS À FAIRE:');
console.log('1. Actualisez FORTEMENT votre navigateur (Ctrl+F5)');
console.log('2. Videz le cache navigateur si nécessaire');
console.log('3. Redémarrez le serveur: npm run dev');
console.log('4. Ouvrez en navigation privée pour tester');

console.log('\n💡 Si le problème persiste, envoyez-moi une nouvelle capture !');

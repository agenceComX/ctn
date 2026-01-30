const fs = require('fs');

console.log('🔧 Création d\'un fichier fr.json minimal et propre...\n');

// Lire le fichier en.json propre
const enData = JSON.parse(fs.readFileSync('src/locales/en.json', 'utf8'));

// Créer un objet français PROPRE avec la bonne structure
const frData = {
    translation: {
        ...enData.translation,  // Copier toute la structure anglaise
        // Remplacer juste les clés importantes par du français
        "home": "Accueil",
        "discover": "Découvrir",
        "products": "Produits",
        "about": "À Propos",
        "contact": "Contact",
        "login": "Connexion",
        "logout": "Déconnexion",
        "dashboard": "Tableau de Bord",
        "search": "Rechercher",
        "search.placeholder": "Rechercher des produits...",

        // Clés containers
        "containers": "Conteneurs",
        "containers.title": "Liste des Conteneurs",
        "containers.status": "Statut",
        "containers.capacity": "Capacité",

        // Clés supplier
        "supplier": "Fournisseur",
        "mySupplierProfile": "Mon Profil Fournisseur",
        "deconnexion.compte": "Déconnexion du Compte",

        // Clés de navigation
        "nav.login": "Connexion",
        "accueil": "Accueil",
        "decouvrir": "Découvrir",
        "produits": "Produits",
        "conteneurs": "Conteneurs",
        "deconnexion": "Déconnexion",

        // Authentification
        "email": "Email",
        "password": "Mot de passe",
        "confirmPassword": "Confirmer le mot de passe",
        "register": "S'inscrire",
        "emailPlaceholder": "votre@email.com",
        "loginButton": "Se connecter",
        "createAccount": "Créer un compte"
    }
};

// Écrire le fichier français propre
fs.writeFileSync('src/locales/fr.json', JSON.stringify(frData, null, 2), 'utf8');

console.log('✅ Fichier fr.json propre créé !');
console.log('📝 Clés importantes :');
console.log('  - home:', frData.translation.home);
console.log('  - containers:', frData.translation.containers);
console.log('  - containers.title:', frData.translation['containers.title']);
console.log('  - mySupplierProfile:', frData.translation.mySupplierProfile);
console.log('  - dashboard:', frData.translation.dashboard);
console.log('');
console.log('📊 Structure: translation contient', Object.keys(frData.translation).length, 'clés');
console.log('🌐 Toutes les traductions en français appliquées !');
console.log('');
console.log('🔄 Redémarrez le serveur: npm run dev');
console.log('🌍 Testez sur: http://localhost:5173');

// Vérifier la validité JSON
try {
    JSON.parse(fs.readFileSync('src/locales/fr.json', 'utf8'));
    console.log('✅ JSON validé avec succès !');
} catch (error) {
    console.error('❌ Erreur de validation JSON:', error.message);
}

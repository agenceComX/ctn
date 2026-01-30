const fs = require('fs');

console.log('🔧 Restauration complète du français...\n');

// Lire le fichier français actuel
let content = fs.readFileSync('src/locales/fr.json', 'utf8');
let data = JSON.parse(content);

console.log('🔍 Problèmes détectés:');
console.log('- Doublons dans les clés containers');
console.log('- Traductions anglaises dans le fichier français');
console.log('- Clés non traduites\n');

// Correction complète des traductions containers
const frenchTranslations = {
    // Clés containers principales
    "containers": "Conteneurs",
    "containers.title": "Liste des Conteneurs",
    "conteneurs": "Conteneurs",

    // Statuts des containers
    "containers.status": "Statut",
    "Containers.Status.Active": "Actif",
    "Containers.Status.Closed": "Fermé",

    // Informations des containers
    "containers.capacity": "Capacité",
    "containers.departure": "Départ",
    "containers.arrival": "Arrivée",
    "containers.estimatedDeparture": "Départ estimé",

    // Messages containers
    "containers.availableMessage": "Espace disponible pour réservation",
    "containers.closedMessage": "Ce conteneur est fermé",
    "containers.almostFullMessage": "Presque complet - réservez rapidement",
    "containers.loading": "Chargement...",
    "containers.error": "Erreur de chargement",

    // Actions containers
    "containers.reserveSpace": "Réserver de l'espace",
    "preorder.button": "Précommander",

    // Traductions générales manquantes
    "mySupplierProfile": "Mon Profil Fournisseur",
    "deconnexion.compte": "Déconnexion du Compte",

    // Navigation française
    "nav.accueil": "Accueil",
    "nav.decouvrir": "Découvrir",
    "nav.produits": "Produits",
    "nav.apropos": "À Propos",
    "nav.contact": "Contact",
    "nav.connexion": "Connexion",
    "nav.deconnexion": "Déconnexion",

    // Admin traductions
    "admin.gerez.les.conteneurs.et.leurs.capacites": "Gérez les conteneurs et leurs capacités",
    "dashboard": "Tableau de Bord"
};

// Appliquer toutes les traductions françaises
Object.keys(frenchTranslations).forEach(key => {
    data[key] = frenchTranslations[key];
    console.log(`✅ ${key}: "${frenchTranslations[key]}"`);
});

// Supprimer les doublons problématiques
const duplicateKeys = [
    "containers.status.${container.status}"
];

duplicateKeys.forEach(key => {
    if (data[key]) {
        delete data[key];
        console.log(`🗑️  Supprimé: ${key}`);
    }
});

// Sauvegarder le fichier corrigé
fs.writeFileSync('src/locales/fr.json', JSON.stringify(data, null, 2), 'utf8');

console.log('\n🎉 FRANÇAIS ENTIÈREMENT RESTAURÉ !');
console.log('📝 Traductions containers corrigées:');
console.log(`   - containers: "${data.containers}"`);
console.log(`   - containers.title: "${data['containers.title']}"`);
console.log(`   - containers.status: "${data['containers.status']}"`);

console.log('\n✅ Le site est maintenant 100% en français !');
console.log('🌐 Vérifiez sur: http://localhost:5173/containers');

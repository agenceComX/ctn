const fs = require('fs');
const path = require('path');

console.log('🔧 Réparation du fichier fr.json...\n');

try {
    // Lire le fichier
    let content = fs.readFileSync('src/locales/fr.json', 'utf8');

    // Supprimer les caractères problématiques à la fin
    content = content.trim();

    // Si le fichier ne se termine pas par }, l'ajouter
    if (!content.endsWith('}')) {
        // Trouver la dernière virgule et la remplacer par une accolade fermante
        content = content.replace(/,\s*$/, '');
        content += '\n}';
    }

    // Essayer de parser pour vérifier
    const data = JSON.parse(content);

    // Ajouter les clés manquantes si elles n'existent pas
    if (!data.containers) {
        data.containers = "Conteneurs";
    }

    if (!data['containers.title']) {
        data['containers.title'] = "Liste des Conteneurs";
    }

    if (!data.mySupplierProfile) {
        data.mySupplierProfile = "Mon Profil Fournisseur";
    }

    if (!data['deconnexion.compte']) {
        data['deconnexion.compte'] = "Déconnexion du Compte";
    }

    // Réécrire le fichier avec la bonne structure
    fs.writeFileSync('src/locales/fr.json', JSON.stringify(data, null, 2), 'utf8');

    console.log('✅ Fichier fr.json réparé avec succès !');
    console.log('📝 Clés ajoutées/vérifiées :');
    console.log('  - containers:', data.containers);
    console.log('  - containers.title:', data['containers.title']);
    console.log('  - mySupplierProfile:', data.mySupplierProfile);
    console.log('  - deconnexion.compte:', data['deconnexion.compte']);

} catch (error) {
    console.error('❌ Erreur lors de la réparation:', error.message);
}

const fs = require('fs');

console.log('🔧 Reconstruction du fr.json basé sur en.json...\n');

try {
    // Lire le template en.json (qui fonctionne)
    const enData = JSON.parse(fs.readFileSync('src/locales/en.json', 'utf8'));

    // Lire le fr.json cassé pour récupérer les traductions françaises existantes
    let frContent = fs.readFileSync('src/locales/fr.json.backup', 'utf8');

    // Extraire les traductions françaises ligne par ligne
    const frTranslations = {};
    const lines = frContent.split('\n');

    for (const line of lines) {
        const match = line.match(/^\s*"([^"]+)":\s*"([^"]+)"/);
        if (match) {
            frTranslations[match[1]] = match[2];
        }
    }

    // Créer un nouveau objet français basé sur la structure anglaise
    const newFrData = {};

    for (const [key, enValue] of Object.entries(enData)) {
        // Si on a une traduction française pour cette clé, l'utiliser
        if (frTranslations[key]) {
            newFrData[key] = frTranslations[key];
        } else {
            // Sinon garder la valeur anglaise (pour debug)
            newFrData[key] = enValue;
        }
    }

    // Ajouter les traductions spécifiques manquantes
    newFrData['containers'] = "Conteneurs";
    newFrData['containers.title'] = "Liste des Conteneurs";
    newFrData['mySupplierProfile'] = "Mon Profil Fournisseur";
    newFrData['deconnexion.compte'] = "Déconnexion du Compte";

    // Écrire le nouveau fichier français
    fs.writeFileSync('src/locales/fr.json', JSON.stringify(newFrData, null, 2), 'utf8');

    // Vérifier que c'est valide
    JSON.parse(fs.readFileSync('src/locales/fr.json', 'utf8'));

    console.log('✅ Fichier fr.json reconstruit avec succès !');
    console.log('📝 Clés importantes vérifiées :');
    console.log('  - containers:', newFrData.containers);
    console.log('  - containers.title:', newFrData['containers.title']);
    console.log('  - mySupplierProfile:', newFrData.mySupplierProfile);
    console.log('  - deconnexion.compte:', newFrData['deconnexion.compte']);

} catch (error) {
    console.error('❌ Erreur:', error.message);
}

const fs = require('fs');

console.log('🔧 Reconstruction complète du fichier fr.json...\n');

// Lire le fichier de sauvegarde et extraire tout sauf les dernières lignes problématiques
let content = fs.readFileSync('src/locales/fr.json.backup', 'utf8');
let lines = content.split('\n');

// Trouver la ligne qui contient "containers.almostFullMessage"
let lastGoodLine = -1;
for (let i = 0; i < lines.length; i++) {
    if (lines[i].includes('containers.almostFullMessage')) {
        lastGoodLine = i;
        break;
    }
}

if (lastGoodLine !== -1) {
    // Garder tout jusqu'à cette ligne incluse
    let goodLines = lines.slice(0, lastGoodLine + 1);

    // Ajouter les nouvelles clés et fermer proprement
    goodLines.push('    "containers.title": "Liste des Conteneurs",');
    goodLines.push('    "containers": "Conteneurs",');
    goodLines.push('    "mySupplierProfile": "Mon Profil Fournisseur",');
    goodLines.push('    "deconnexion.compte": "Déconnexion du Compte"');
    goodLines.push('  }');

    const newContent = goodLines.join('\n');

    try {
        // Vérifier que le JSON est valide
        JSON.parse(newContent);

        // Écrire le nouveau fichier
        fs.writeFileSync('src/locales/fr.json', newContent, 'utf8');
        console.log('✅ Fichier fr.json reconstruit avec succès !');
        console.log('📝 Clés ajoutées : containers, containers.title, mySupplierProfile, deconnexion.compte');

    } catch (error) {
        console.error('❌ Le JSON reconstruit n\'est pas valide:', error.message);
    }
} else {
    console.error('❌ Impossible de trouver la ligne de référence');
}

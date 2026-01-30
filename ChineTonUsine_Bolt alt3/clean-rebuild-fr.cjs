const fs = require('fs');

console.log('🔧 Nettoyage et reconstruction du fichier fr.json...\n');

// Lire le contenu
let content = fs.readFileSync('src/locales/fr.json.backup', 'utf8');

// Supprimer les lignes dupliquées et problématiques à la fin
let lines = content.split('\n');

// Trouver la ligne "containers.almostFullMessage" et couper là
let cutIndex = -1;
for (let i = 0; i < lines.length; i++) {
    if (lines[i].includes('containers.almostFullMessage')) {
        cutIndex = i;
        break;
    }
}

if (cutIndex !== -1) {
    // Garder tout jusqu'à cette ligne incluse
    lines = lines.slice(0, cutIndex + 1);

    // S'assurer que la dernière ligne se termine par une virgule
    if (!lines[lines.length - 1].trim().endsWith(',')) {
        lines[lines.length - 1] = lines[lines.length - 1].trim() + ',';
    }

    // Ajouter les clés manquantes
    lines.push('    "containers.title": "Liste des Conteneurs",');
    lines.push('    "containers": "Conteneurs",');
    lines.push('    "mySupplierProfile": "Mon Profil Fournisseur",');
    lines.push('    "deconnexion.compte": "Déconnexion du Compte"');
    lines.push('  }');

    const newContent = lines.join('\n');

    try {
        // Valider le JSON
        const parsed = JSON.parse(newContent);

        // Écrire le fichier propre
        fs.writeFileSync('src/locales/fr.json', JSON.stringify(parsed, null, 2), 'utf8');

        console.log('✅ Fichier fr.json nettoyé et reconstruit !');
        console.log('📝 Clés finales : containers, containers.title, mySupplierProfile, deconnexion.compte');

    } catch (error) {
        console.error('❌ Erreur de validation JSON:', error.message);
        console.log('Tentative d\'écriture directe...');
        fs.writeFileSync('src/locales/fr.json', newContent, 'utf8');
    }
}

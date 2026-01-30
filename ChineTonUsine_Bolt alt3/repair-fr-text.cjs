const fs = require('fs');

console.log('🔧 Réparation en mode texte du fichier fr.json...\n');

try {
    // Lire le contenu en mode texte
    let content = fs.readFileSync('src/locales/fr.json', 'utf8');

    // Supprimer les lignes problématiques à la fin et reconstruire proprement
    let lines = content.split('\n');

    // Trouver la dernière ligne avec du contenu JSON valide
    let lastValidLine = -1;
    for (let i = lines.length - 1; i >= 0; i--) {
        if (lines[i].trim() && !lines[i].trim().startsWith('}')) {
            lastValidLine = i;
            break;
        }
    }

    if (lastValidLine !== -1) {
        // Garder seulement les lignes valides
        lines = lines.slice(0, lastValidLine + 1);

        // S'assurer que la dernière ligne se termine par une virgule
        if (lines[lastValidLine] && !lines[lastValidLine].trim().endsWith(',')) {
            lines[lastValidLine] = lines[lastValidLine].trim() + ',';
        }

        // Ajouter les nouvelles clés
        lines.push('    "containers": "Conteneurs",');
        lines.push('    "containers.title": "Liste des Conteneurs",');
        lines.push('    "mySupplierProfile": "Mon Profil Fournisseur",');
        lines.push('    "deconnexion.compte": "Déconnexion du Compte"');
        lines.push('  }');

        // Réécrire le fichier
        const newContent = lines.join('\n');
        fs.writeFileSync('src/locales/fr.json', newContent, 'utf8');

        console.log('✅ Fichier fr.json réparé en mode texte !');

        // Vérifier que le JSON est valide maintenant
        try {
            JSON.parse(newContent);
            console.log('✅ JSON valide confirmé !');
        } catch (parseError) {
            console.log('⚠️  Vérification JSON:', parseError.message);
        }
    }

} catch (error) {
    console.error('❌ Erreur:', error.message);
}

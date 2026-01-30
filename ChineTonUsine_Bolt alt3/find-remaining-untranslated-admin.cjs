const fs = require('fs');
const path = require('path');

// Fonction pour chercher des textes français non traduits
function findUntranslatedTexts(filePath) {
    try {
        const content = fs.readFileSync(filePath, 'utf8');
        const lines = content.split('\n');
        const untranslatedTexts = [];

        lines.forEach((line, index) => {
            const lineNum = index + 1;

            // Ignorer les lignes avec t() ou les commentaires
            if (line.includes('{t(') || line.includes('//') || line.includes('/*') || line.includes('import')) {
                return;
            }

            // Chercher des textes français dans les chaînes
            const patterns = [
                // Textes entre guillemets simples
                /'([^']*[àâäéèêëïîôùûüÿçñÀÂÄÉÈÊËÏÎÔÙÛÜŸÇÑ][^']*?)'/g,
                // Textes entre guillemets doubles  
                /"([^"]*[àâäéèêëïîôùûüÿçñÀÂÄÉÈÊËÏÎÔÙÛÜŸÇÑ][^"]*?)"/g,
                // Textes dans JSX sans guillemets mais avec accents
                />([^<]*[àâäéèêëïîôùûüÿçñÀÂÄÉÈÊËÏÎÔÙÛÜŸÇÑ][^<]*?)</g,
                // Mots français courants
                /\b(Créer|Modifier|Supprimer|Ajouter|Enregistrer|Annuler|Confirmer|Retour|Suivant|Précédent|Rechercher|Filtrer|Trier|Exporter|Importer|Télécharger|Paramètres|Configuration|Profil|Compte|Utilisateur|Email|Mot|passe|Nom|Prénom|Adresse|Téléphone|Date|Heure|Statut|Actif|Inactif|En|cours|Terminé|Erreur|Succès|Information|Avertissement|Danger|Primaire|Secondaire|Principal|Administrateur|Client|Fournisseur|Sourceur|Commande|Produit|Service|Facture|Paiement|Livraison|Stock|Inventaire|Rapport|Statistiques|Analyse|Dashboard|Tableau|bord|Navigation|Menu|Sidebar|Header|Footer|Contenu|Page|Section|Article|Liste|Détails|Formulaire|Champ|Bouton|Lien|Image|Vidéo|Audio|Fichier|Document|Dossier|Archive|Sauvegarde|Restauration|Synchronisation|Notification|Message|Alerte|Popup|Modal|Dialog|Tooltip|Loader|Spinner|Progress|Pagination|Tabs|Accordion|Dropdown|Select|Input|Textarea|Checkbox|Radio|Switch|Slider|Calendar|DatePicker|TimePicker|ColorPicker|FileUpload|Search|Filter|Sort|Grid|Table|Card|Panel|Widget|Chart|Graph|Map|Gallery|Carousel|Timeline|Tree|Breadcrumb|Steps|Wizard|Form|Validation|Required|Obligatoire|Optionnel|Invalide|Valide|Minimum|Maximum|Longueur|Format|Type|Taille|Poids|Largeur|Hauteur|Couleur|Style|Theme|Light|Dark|Mode|Language|Langue|Traduction|Locale|Region|Timezone|Currency|Devise|Prix|Montant|Quantité|Total|Subtotal|Taxes|Remise|Pourcentage|Unité|Mesure|Poids|Volume|Superficie|Longueur)\b/g
            ];

            patterns.forEach(pattern => {
                let match;
                while ((match = pattern.exec(line)) !== null) {
                    const text = match[1] || match[0];
                    if (text && text.length > 2 && !text.includes('className') && !text.includes('import')) {
                        untranslatedTexts.push({
                            line: lineNum,
                            text: text.trim(),
                            context: line.trim()
                        });
                    }
                }
            });
        });

        return untranslatedTexts;
    } catch (error) {
        console.error(`Erreur lors de la lecture de ${filePath}:`, error.message);
        return [];
    }
}

// Fichiers à analyser
const filesToCheck = [
    'C:/Users/Mon PC/Desktop/ChineTonUsine_Bolt alt3/src/pages/admin/DashboardPage.tsx',
    'C:/Users/Mon PC/Desktop/ChineTonUsine_Bolt alt3/src/components/AdminSidebar.tsx',
    'C:/Users/Mon PC/Desktop/ChineTonUsine_Bolt alt3/src/layouts/AdminLayout.tsx'
];

console.log('🔍 RECHERCHE DES TEXTES NON TRADUITS DANS L\'ADMIN PANEL');
console.log('===========================================================\n');

let totalUntranslated = 0;

filesToCheck.forEach(filePath => {
    if (fs.existsSync(filePath)) {
        console.log(`📄 Analyse de ${path.basename(filePath)}:`);
        const untranslatedTexts = findUntranslatedTexts(filePath);

        if (untranslatedTexts.length === 0) {
            console.log('   ✅ Aucun texte non traduit trouvé\n');
        } else {
            console.log(`   ❌ ${untranslatedTexts.length} texte(s) non traduit(s) trouvé(s):\n`);

            untranslatedTexts.forEach((item, index) => {
                console.log(`   ${index + 1}. Ligne ${item.line}: "${item.text}"`);
                console.log(`      Contexte: ${item.context.substring(0, 80)}${item.context.length > 80 ? '...' : ''}\n`);
            });
        }

        totalUntranslated += untranslatedTexts.length;
    } else {
        console.log(`❌ Fichier non trouvé: ${filePath}\n`);
    }
});

console.log(`📊 RÉSUMÉ: ${totalUntranslated} texte(s) français non traduit(s) trouvé(s) au total`);
console.log('\n🎯 Prochaines étapes:');
console.log('1. Créer les clés de traduction pour ces textes');
console.log('2. Remplacer les textes par des appels t()');
console.log('3. Ajouter les traductions dans tous les fichiers de langue');

const fs = require('fs');
const path = require('path');

// Chemin du fichier du tableau de bord admin
const dashboardPath = 'C:/Users/Mon PC/Desktop/ChineTonUsine_Bolt alt3/src/pages/admin/DashboardPage.tsx';

// Mappings des textes à traduire
const textMappings = [
    // Messages d'erreur et de succès
    ['Erreur lors du chargement des utilisateurs', 'erreur.chargement.utilisateurs'],
    ['Utilisateur ${email} créé avec succès', 'utilisateur.cree.succes'],
    ['Erreur lors de la création de l\'utilisateur', 'erreur.creation.utilisateur'],
    ['Utilisateur ${selectedUser.email} supprimé avec succès', 'utilisateur.supprime.succes'],
    ['Erreur lors de la suppression de l\'utilisateur', 'erreur.suppression.utilisateur'],
    ['Erreur lors de la mise à jour de l\'utilisateur', 'erreur.mise.a.jour.utilisateur'],
    ['Utilisateur mis à jour avec succès', 'utilisateur.mis.a.jour.succes'],

    // Interface utilisateur
    ['utilisateur(s) trouvé(s)', 'utilisateurs.trouves'],
    ['Chargement des utilisateurs...', 'chargement.utilisateurs'],
    ['Aucun utilisateur trouvé.', 'aucun.utilisateur.trouve'],
    ['Modifier l\'utilisateur', 'modifier.utilisateur'],
    ['Êtes-vous sûr de vouloir supprimer l\'utilisateur', 'confirmer.suppression.utilisateur'],
    ['Cette action est irréversible.', 'action.irreversible'],

    // Titres et labels
    ['Tableau de bord Admin', 'tableau.de.bord.admin'],
    ['Vue d\'ensemble', 'vue.ensemble'],
    ['Gestion des utilisateurs', 'gestion.des.utilisateurs'],
    ['Paramètres', 'parametres'],
    ['Statistiques', 'statistiques']
];

console.log('🚀 Début de la traduction du tableau de bord admin...');

try {
    // Lire le fichier
    let content = fs.readFileSync(dashboardPath, 'utf8');
    console.log('✅ Fichier lu avec succès');

    let changesCount = 0;

    // Appliquer les remplacements
    textMappings.forEach(([originalText, translationKey]) => {
        const regex = new RegExp(originalText.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g');

        if (content.includes(originalText)) {
            console.log(`🔄 Traduction: "${originalText}" -> "t('${translationKey}')")`);

            // Cas spécial pour les messages avec variables
            if (originalText.includes('${')) {
                if (originalText.includes('${email}')) {
                    content = content.replace(
                        /`Utilisateur \${email} créé avec succès`/g,
                        '`${t(\'utilisateur.cree.succes\').replace(\'{{email}}\', email)}`'
                    );
                } else if (originalText.includes('${selectedUser.email}')) {
                    content = content.replace(
                        /`Utilisateur \${selectedUser\.email} supprimé avec succès`/g,
                        '`${t(\'utilisateur.supprime.succes\').replace(\'{{email}}\', selectedUser.email)}`'
                    );
                }
            }
            // Cas spécial pour les messages d'erreur
            else if (originalText.includes('Erreur lors')) {
                content = content.replace(
                    new RegExp(`'${originalText}'`, 'g'),
                    `t('${translationKey}')`
                );
            }
            // Messages simples entre guillemets
            else if (originalText.includes('utilisateur(s)')) {
                content = content.replace(
                    /(\d+) utilisateur\(s\) trouvé\(s\)/g,
                    `{filteredUsers.length} ${t('utilisateurs.trouves')}`
                );
            }
            // Autres cas
            else {
                content = content.replace(
                    new RegExp(`'${originalText}'`, 'g'),
                    `t('${translationKey}')`
                );
                content = content.replace(
                    new RegExp(`"${originalText}"`, 'g'),
                    `{t('${translationKey}')}`
                );
                content = content.replace(
                    new RegExp(`>${originalText}<`, 'g'),
                    `>{t('${translationKey}')}<`
                );
            }

            changesCount++;
        }
    });

    // Écrire le fichier modifié
    fs.writeFileSync(dashboardPath, content, 'utf8');
    console.log(`✅ Fichier sauvegardé avec ${changesCount} modifications`);

} catch (error) {
    console.error('❌ Erreur:', error.message);
}

console.log('🎉 Traduction du tableau de bord admin terminée !');

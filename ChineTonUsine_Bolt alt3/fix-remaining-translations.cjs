const fs = require('fs');
const path = require('path');

console.log('🔄 MISE À JOUR DES TRADUCTIONS DANS LES FICHIERS ADMIN...');

const dashboardPath = path.join(__dirname, 'src/pages/admin/DashboardPage.tsx');
const adminSidebarPath = path.join(__dirname, 'src/components/AdminSidebar.tsx');
const adminLayoutPath = path.join(__dirname, 'src/layouts/AdminLayout.tsx');

// Remplacements pour DashboardPage.tsx
const dashboardReplacements = [
    // Messages de succès/erreur
    ["'Utilisateur mis à jour avec succès'", "t('utilisateur.mis.a.jour.succes')"],
    ["'Erreur lors de la mise à jour:'", "t('erreur.mise.a.jour')"],
    ["'Erreur lors de la mise à jour de l'utilisateur'", "t('erreur.mise.a.jour.utilisateur')"],

    // Titres des modales
    [">Modifier l'utilisateur<", ">{t('modifier.utilisateur')}<"],

    // Labels de formulaires
    ['label="Email"', 'label={t("email")}'],
    ['label="Mot de passe"', 'label={t("mot.de.passe")}'],
    ['label="Nom"', 'label={t("nom")}'],
    ['label="Rôle"', 'label={t("role")}'],

    // Options de rôles
    ["label: 'Client'", "label: t('role.client')"],
    ["label: 'Fournisseur'", "label: t('role.fournisseur')"],
    ["label: 'Administrateur'", "label: t('role.administrateur')"],
];

try {
    // Lecture du fichier DashboardPage
    let dashboardContent = fs.readFileSync(dashboardPath, 'utf8');

    // Appliquer tous les remplacements
    dashboardReplacements.forEach(([oldText, newText]) => {
        const originalContent = dashboardContent;
        dashboardContent = dashboardContent.replace(new RegExp(oldText.replace(/[.*+?^${}()|[\\]\\\\]/g, '\\\\$&'), 'g'), newText);

        if (dashboardContent !== originalContent) {
            console.log(`✅ Remplacé: ${oldText} -> ${newText}`);
        }
    });

    // Écriture du fichier mis à jour
    fs.writeFileSync(dashboardPath, dashboardContent, 'utf8');
    console.log('✅ DashboardPage.tsx mis à jour');

} catch (error) {
    console.error('❌ Erreur lors de la mise à jour de DashboardPage.tsx:', error.message);
}

// Mise à jour AdminSidebar - remplacer "Admin Panel v1.0"
try {
    let sidebarContent = fs.readFileSync(adminSidebarPath, 'utf8');
    sidebarContent = sidebarContent.replace('Admin Panel v1.0', "{t('admin.panel')} {t('version')}");
    fs.writeFileSync(adminSidebarPath, sidebarContent, 'utf8');
    console.log('✅ AdminSidebar.tsx mis à jour');
} catch (error) {
    console.error('❌ Erreur lors de la mise à jour de AdminSidebar.tsx:', error.message);
}

console.log('✨ Mise à jour terminée !');

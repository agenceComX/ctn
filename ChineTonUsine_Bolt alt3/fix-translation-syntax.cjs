const fs = require('fs');
const path = require('path');

console.log('🔧 CORRECTION AUTOMATIQUE DES ERREURS DE SYNTAXE t()');
console.log('='.repeat(60));

// Liste des fichiers admin à corriger
const adminFiles = [
    'src/pages/admin/DashboardPage.tsx',
    'src/pages/admin/UsersPage.tsx',
    'src/pages/admin/SuppliersPage.tsx',
    'src/pages/admin/OrdersPage.tsx',
    'src/pages/admin/DocumentsPage.tsx',
    'src/pages/admin/ContainersManagementPage.tsx',
    'src/pages/admin/ReportsPage.tsx',
    'src/pages/admin/SettingsPage.tsx',
    'src/pages/admin/ModerationPage.tsx',
    'src/pages/admin/AlertsPage.tsx',
    'src/pages/admin/DatabasePage.tsx',
    'src/pages/admin/ProductionUserManagement.tsx',
    'src/components/AdminSidebar.tsx',
    'src/layouts/AdminLayout.tsx',
    'src/components/admin/CreateUserModal.tsx',
    'src/components/admin/UserResetPanel.tsx',
    'src/components/admin/AdminTestPanel.tsx',
    'src/components/admin/UltimateUserPanel.tsx',
    'src/components/admin/UserCreationTest.tsx',
    'src/components/admin/QuickAdminLogin.tsx'
];

// Fonction pour corriger un fichier
function fixFile(filePath) {
    try {
        if (!fs.existsSync(filePath)) {
            console.log(`⚠️  Fichier introuvable: ${filePath}`);
            return { processed: false, fixes: 0 };
        }

        let content = fs.readFileSync(filePath, 'utf8');
        let fixCount = 0;
        const fileName = path.basename(filePath);

        console.log(`\n🔍 Correction: ${fileName}`);

        // Pattern pour détecter les erreurs {t('key')} et les corriger en t('key')
        const incorrectPattern = /{t\('([^']+)'\)}/g;

        let match;
        while ((match = incorrectPattern.exec(content)) !== null) {
            const key = match[1];
            const incorrectUsage = match[0];
            const correctUsage = `t('${key}')`;

            content = content.replace(incorrectUsage, correctUsage);
            fixCount++;
            console.log(`   ✅ Corrigé: ${incorrectUsage} → ${correctUsage}`);
        }

        // Corriger aussi les variantes avec guillemets doubles
        const incorrectPatternDouble = /{t\("([^"]+)"\)}/g;

        while ((match = incorrectPatternDouble.exec(content)) !== null) {
            const key = match[1];
            const incorrectUsage = match[0];
            const correctUsage = `t("${key}")`;

            content = content.replace(incorrectUsage, correctUsage);
            fixCount++;
            console.log(`   ✅ Corrigé: ${incorrectUsage} → ${correctUsage}`);
        }

        // Écrire le fichier corrigé
        if (fixCount > 0) {
            fs.writeFileSync(filePath, content, 'utf8');
            console.log(`   📝 ${fixCount} corrections appliquées`);
        } else {
            console.log(`   ✅ Aucune correction nécessaire`);
        }

        return { processed: true, fixes: fixCount };

    } catch (error) {
        console.error(`   ❌ Erreur: ${error.message}`);
        return { processed: false, fixes: 0 };
    }
}

// Traiter tous les fichiers admin
let totalFixes = 0;
let processedFiles = 0;

console.log('🔄 Début de la correction des fichiers admin...\n');

adminFiles.forEach(relativePath => {
    const fullPath = path.join(__dirname, relativePath);
    const result = fixFile(fullPath);

    if (result.processed) {
        processedFiles++;
        totalFixes += result.fixes;
    }
});

// Résumé final
console.log('\n' + '='.repeat(60));
console.log('🎉 CORRECTION TERMINÉE !');
console.log(`📁 Fichiers traités: ${processedFiles}/${adminFiles.length}`);
console.log(`🔧 Total des corrections: ${totalFixes}`);

if (totalFixes > 0) {
    console.log('\n✨ Toutes les erreurs de syntaxe t() ont été corrigées !');
    console.log('🚀 Le build devrait maintenant fonctionner correctement.');
} else {
    console.log('\n✅ Aucune erreur de syntaxe détectée.');
}

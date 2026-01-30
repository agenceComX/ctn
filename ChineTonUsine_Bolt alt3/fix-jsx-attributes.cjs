const fs = require('fs');
const path = require('path');

console.log('🔧 CORRECTION FINALE - ATTRIBUTS JSX t()');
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

// Fonction pour corriger les attributs JSX
function fixJSXAttributes(filePath) {
    try {
        if (!fs.existsSync(filePath)) {
            console.log(`⚠️  Fichier introuvable: ${filePath}`);
            return { processed: false, fixes: 0 };
        }

        let content = fs.readFileSync(filePath, 'utf8');
        let fixCount = 0;
        const fileName = path.basename(filePath);

        console.log(`\n🔍 Correction: ${fileName}`);

        // Pattern pour les attributs JSX qui doivent avoir des accolades
        const jsxAttributes = [
            'placeholder', 'title', 'label', 'value', 'defaultValue',
            'aria-label', 'alt', 'data-tooltip', 'hint'
        ];

        jsxAttributes.forEach(attr => {
            // Pattern pour détecter attribut=t('key') et le corriger en attribut={t('key')}
            const pattern = new RegExp(`(${attr})=t\\((['"][^'"]+['"])\\)`, 'g');

            let match;
            while ((match = pattern.exec(content)) !== null) {
                const attribute = match[1];
                const key = match[2];
                const incorrectUsage = match[0];
                const correctUsage = `${attribute}={t(${key})}`;

                content = content.replace(incorrectUsage, correctUsage);
                fixCount++;
                console.log(`   ✅ Corrigé: ${incorrectUsage} → ${correctUsage}`);
            }
        });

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

console.log('🔄 Début de la correction des attributs JSX...\n');

adminFiles.forEach(relativePath => {
    const fullPath = path.join(__dirname, relativePath);
    const result = fixJSXAttributes(fullPath);

    if (result.processed) {
        processedFiles++;
        totalFixes += result.fixes;
    }
});

// Résumé final
console.log('\n' + '='.repeat(60));
console.log('🎉 CORRECTION FINALE TERMINÉE !');
console.log(`📁 Fichiers traités: ${processedFiles}/${adminFiles.length}`);
console.log(`🔧 Total des corrections: ${totalFixes}`);

if (totalFixes > 0) {
    console.log('\n✨ Toutes les erreurs d\'attributs JSX ont été corrigées !');
    console.log('🚀 Le build devrait maintenant fonctionner parfaitement.');
} else {
    console.log('\n✅ Aucune erreur d\'attribut JSX détectée.');
}

const fs = require('fs');
const path = require('path');

console.log('🔍 SCAN COMPLET DE L\'ADMIN PANEL POUR TRADUCTIONS');
console.log('='.repeat(60));

// Liste de tous les fichiers admin à scanner
const adminFiles = [
    // Pages admin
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

    // Composants admin
    'src/components/AdminSidebar.tsx',
    'src/layouts/AdminLayout.tsx',

    // Composants admin spécifiques (s'ils existent)
    'src/components/admin/CreateUserModal.tsx',
    'src/components/admin/UserResetPanel.tsx',
    'src/components/admin/AdminTestPanel.tsx',
    'src/components/admin/UltimateUserPanel.tsx',
    'src/components/admin/UserCreationTest.tsx',
    'src/components/admin/QuickAdminLogin.tsx',
];

// Fonction pour extraire le texte français non traduit
function extractFrenchText(content, filePath) {
    const results = [];
    const lines = content.split('\n');

    lines.forEach((line, index) => {
        const lineNum = index + 1;

        // Patterns pour détecter le texte français
        const patterns = [
            // Texte entre guillemets simples ou doubles
            /'([^']*[àâäéèêëïîôöùûüÿñçÀÂÄÉÈÊËÏÎÔÖÙÛÜŸÑÇ][^']*)'/g,
            /"([^"]*[àâäéèêëïîôöùûüÿñçÀÂÄÉÈÊËÏÎÔÖÙÛÜŸÑÇ][^"]*)"/g,

            // Mots français courants dans les templates
            />([^<]*(?:utilisateur|admin|client|fournisseur|commande|document|rapport|paramètre|modération|alerte|base de données|gestion|création|modification|suppression|recherche|filtre|statut|actif|inactif|en cours|terminé|annulé)[^<]*)</gi,

            // Texte dans les balises HTML/JSX
            />([^<]*[àâäéèêëïîôöùûüÿñçÀÂÄÉÈÊËÏÎÔÖÙÛÜŸÑÇ][^<]*)</g,

            // Placeholders et labels
            /placeholder="([^"]*[àâäéèêëïîôöùûüÿñçÀÂÄÉÈÊËÏÎÔÖÙÛÜŸÑÇ][^"]*)"/g,
            /label="([^"]*[àâäéèêëïîôöùûüÿñçÀÂÄÉÈÊËÏÎÔÖÙÛÜŸÑÇ][^"]*)"/g,
            /title="([^"]*[àâäéèêëïîôöùûüÿñçÀÂÄÉÈÊËÏÎÔÖÙÛÜŸÑÇ][^"]*)"/g,

            // Messages dans console.log, alert, etc.
            /console\.(?:log|error|warn)\(['"]([^'"]*[àâäéèêëïîôöùûüÿñçÀÂÄÉÈÊËÏÎÔÖÙÛÜŸÑÇ][^'"]*)['"]/g,

            // Texte dans les commentaires (optionnel)
            /\/\/\s*([^\n]*[àâäéèêëïîôöùûüÿñçÀÂÄÉÈÊËÏÎÔÖÙÛÜŸÑÇ][^\n]*)/g,
        ];

        patterns.forEach(pattern => {
            let match;
            while ((match = pattern.exec(line)) !== null) {
                const text = match[1].trim();

                // Ignorer les mots trop courts, les URLs, les classes CSS, etc.
                if (text.length < 2 ||
                    text.includes('http') ||
                    text.includes('www') ||
                    text.includes('className') ||
                    text.includes('px-') ||
                    text.includes('py-') ||
                    text.includes('bg-') ||
                    text.includes('text-') ||
                    text.includes('hover:') ||
                    text.includes('dark:') ||
                    text.startsWith('t(') ||
                    text.includes('{t(')) {
                    continue;
                }

                results.push({
                    file: path.basename(filePath),
                    line: lineNum,
                    text: text,
                    context: line.trim().substring(0, 100)
                });
            }
        });
    });

    return results;
}

// Fonction pour scanner un fichier
function scanFile(filePath) {
    try {
        if (!fs.existsSync(filePath)) {
            console.log(`⚠️  Fichier introuvable: ${filePath}`);
            return [];
        }

        const content = fs.readFileSync(filePath, 'utf8');
        return extractFrenchText(content, filePath);
    } catch (error) {
        console.error(`❌ Erreur lors de la lecture de ${filePath}:`, error.message);
        return [];
    }
}

// Scanner tous les fichiers admin
let totalFindings = [];
let scannedFiles = 0;

console.log('📁 Scan des fichiers admin...\n');

adminFiles.forEach(relativePath => {
    const fullPath = path.join(__dirname, relativePath);
    console.log(`🔍 Scan: ${relativePath}`);

    const findings = scanFile(fullPath);

    if (findings.length > 0) {
        console.log(`   ❌ ${findings.length} texte(s) français trouvé(s)`);
        totalFindings = totalFindings.concat(findings.map(f => ({ ...f, fullPath: relativePath })));
    } else {
        console.log(`   ✅ Aucun texte français détecté`);
    }

    scannedFiles++;
});

// Résumé des résultats
console.log('\n' + '='.repeat(60));
console.log(`📊 RÉSUMÉ DU SCAN COMPLET`);
console.log(`📁 Fichiers scannés: ${scannedFiles}`);
console.log(`📝 Textes français détectés: ${totalFindings.length}`);

if (totalFindings.length > 0) {
    console.log('\n🔍 DÉTAIL DES TEXTES TROUVÉS:');
    console.log('-'.repeat(60));

    // Grouper par fichier
    const byFile = {};
    totalFindings.forEach(finding => {
        if (!byFile[finding.file]) {
            byFile[finding.file] = [];
        }
        byFile[finding.file].push(finding);
    });

    Object.keys(byFile).forEach(fileName => {
        console.log(`\n📄 ${fileName}:`);
        byFile[fileName].forEach((finding, index) => {
            console.log(`   ${index + 1}. Ligne ${finding.line}: "${finding.text}"`);
            console.log(`      Contexte: ${finding.context}`);
        });
    });

    // Générer les clés de traduction suggérées
    console.log('\n💡 CLÉS DE TRADUCTION SUGGÉRÉES:');
    console.log('-'.repeat(60));

    const uniqueTexts = [...new Set(totalFindings.map(f => f.text))];
    uniqueTexts.forEach(text => {
        const key = text.toLowerCase()
            .replace(/[àâä]/g, 'a')
            .replace(/[éèêë]/g, 'e')
            .replace(/[ïî]/g, 'i')
            .replace(/[ôö]/g, 'o')
            .replace(/[ùûü]/g, 'u')
            .replace(/[ÿ]/g, 'y')
            .replace(/[ç]/g, 'c')
            .replace(/[^a-z0-9]/g, '.')
            .replace(/\\.+/g, '.')
            .replace(/^\\.|\\.$/, '');

        console.log(`"${key}": "${text}",`);
    });
}

console.log('\n✨ Scan terminé !');
console.log('🎯 Prochaines étapes:');
console.log('1. Créer les clés de traduction pour ces textes');
console.log('2. Traduire dans toutes les langues');
console.log('3. Remplacer dans les fichiers par t(key)');

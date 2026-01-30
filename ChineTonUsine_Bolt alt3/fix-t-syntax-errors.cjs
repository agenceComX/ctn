#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

/**
 * Script pour corriger les erreurs de syntaxe t'(...) et les appels t() mal formatés
 */

const fixTSyntaxErrors = () => {
    console.log('🔧 Correction des erreurs de syntaxe t()...\n');

    // Dossiers à scanner dans l'admin
    const adminPaths = [
        path.join(__dirname, 'src', 'pages', 'admin'),
        path.join(__dirname, 'src', 'components', 'admin'),
        path.join(__dirname, 'src', 'layouts', 'AdminLayout.tsx')
    ];

    const corrections = [];

    // Fonction pour scanner et corriger un fichier
    const fixFileErrors = (filePath) => {
        try {
            let content = fs.readFileSync(filePath, 'utf8');
            let modified = false;
            const originalContent = content;

            // 1. Corriger les appels t() dans du HTML (sans {})
            const htmlTCallPattern = />([^<]*?)t\('([^']+)'\)([^<]*?)</g;
            content = content.replace(htmlTCallPattern, (match, before, key, after) => {
                if (!before.includes('{') && !after.includes('}')) {
                    modified = true;
                    corrections.push({
                        file: path.relative(__dirname, filePath),
                        error: `t('${key}') in HTML without {}`,
                        fix: `{t('${key}')}`,
                        line: (originalContent.substring(0, originalContent.indexOf(match)).match(/\\n/g) || []).length + 1
                    });
                    return `>${before}{t('${key}')}${after}<`;
                }
                return match;
            });

            // 2. Corriger les labels mal formatés
            const labelTPattern = /([a-zA-Z._-]+)t\('([^']+)'\)<\/label>/g;
            content = content.replace(labelTPattern, (match, before, key) => {
                modified = true;
                corrections.push({
                    file: path.relative(__dirname, filePath),
                    error: `${before}t('${key}')</label>`,
                    fix: `{t('${key}')}</label>`,
                    line: (originalContent.substring(0, originalContent.indexOf(match)).match(/\\n/g) || []).length + 1
                });
                return `${before}{t('${key}')}</label>`;
            });

            // 3. Corriger les options dans select mal formatés
            const optionTPattern = /<option value="([^"]+)">t\('([^']+)'\)<\/option>/g;
            content = content.replace(optionTPattern, (match, value, key) => {
                modified = true;
                corrections.push({
                    file: path.relative(__dirname, filePath),
                    error: `<option>t('${key}')</option>`,
                    fix: `<option>{t('${key}')}</option>`,
                    line: (originalContent.substring(0, originalContent.indexOf(match)).match(/\\n/g) || []).length + 1
                });
                return `<option value="${value}">{t('${key}')}</option>`;
            });

            // 4. Corriger les th mal formatés
            const thTPattern = /<th[^>]*>t\('([^']+)'\)<\/th>/g;
            content = content.replace(thTPattern, (match, key) => {
                modified = true;
                corrections.push({
                    file: path.relative(__dirname, filePath),
                    error: `<th>t('${key}')</th>`,
                    fix: `<th>{t('${key}')}</th>`,
                    line: (originalContent.substring(0, originalContent.indexOf(match)).match(/\\n/g) || []).length + 1
                });
                return match.replace(`t('${key}')`, `{t('${key}')}`);
            });

            // 5. Corriger les h4 mal formatés
            const h4TPattern = /<h4[^>]*>t\('([^']+)'\)<\/h4>/g;
            content = content.replace(h4TPattern, (match, key) => {
                modified = true;
                corrections.push({
                    file: path.relative(__dirname, filePath),
                    error: `<h4>t('${key}')</h4>`,
                    fix: `<h4>{t('${key}')}</h4>`,
                    line: (originalContent.substring(0, originalContent.indexOf(match)).match(/\\n/g) || []).length + 1
                });
                return match.replace(`t('${key}')`, `{t('${key}')}`);
            });

            // 6. Corriger les boutons mal formatés
            const buttonTPattern = /([^{])t\('([^']+)'\)(\s*)<\/Button>/g;
            content = content.replace(buttonTPattern, (match, before, key, after) => {
                modified = true;
                corrections.push({
                    file: path.relative(__dirname, filePath),
                    error: `${before}t('${key}')${after}</Button>`,
                    fix: `${before}{t('${key}')}${after}</Button>`,
                    line: (originalContent.substring(0, originalContent.indexOf(match)).match(/\\n/g) || []).length + 1
                });
                return `${before}{t('${key}')}${after}</Button>`;
            });

            if (modified) {
                fs.writeFileSync(filePath, content, 'utf8');
                console.log(`✅ ${path.relative(__dirname, filePath)}: Corrections appliquées`);
            }

        } catch (error) {
            console.error(`❌ Erreur lors de la correction de ${filePath}:`, error.message);
        }
    };

    // Scanner tous les fichiers admin
    const scanDirectory = (dirPath) => {
        if (fs.existsSync(dirPath)) {
            if (fs.statSync(dirPath).isFile()) {
                // C'est un fichier unique (AdminLayout.tsx)
                if (dirPath.endsWith('.tsx') || dirPath.endsWith('.ts')) {
                    fixFileErrors(dirPath);
                }
            } else {
                // C'est un dossier
                const files = fs.readdirSync(dirPath);
                files.forEach(file => {
                    const fullPath = path.join(dirPath, file);
                    const stat = fs.statSync(fullPath);

                    if (stat.isDirectory()) {
                        scanDirectory(fullPath);
                    } else if (file.endsWith('.tsx') || file.endsWith('.ts')) {
                        fixFileErrors(fullPath);
                    }
                });
            }
        }
    };

    // Scanner tous les chemins admin
    adminPaths.forEach(adminPath => {
        scanDirectory(adminPath);
    });

    // Afficher le résumé
    console.log(`\\n📊 RÉSUMÉ DES CORRECTIONS:`);
    console.log(`🔧 Total corrections: ${corrections.length}`);

    if (corrections.length > 0) {
        console.log(`\\n📋 DÉTAIL DES CORRECTIONS:`);
        corrections.forEach((correction, index) => {
            console.log(`${index + 1}. ${correction.file}:${correction.line}`);
            console.log(`   ❌ ${correction.error}`);
            console.log(`   ✅ ${correction.fix}`);
            console.log('');
        });

        // Sauvegarder le rapport
        const reportPath = path.join(__dirname, 'admin-syntax-fixes.json');
        fs.writeFileSync(reportPath, JSON.stringify({
            timestamp: new Date().toISOString(),
            totalCorrections: corrections.length,
            corrections: corrections
        }, null, 4));

        console.log(`💾 Rapport sauvegardé dans: ${reportPath}`);
    } else {
        console.log('🎉 Aucune correction nécessaire !');
    }

    console.log('\\n✅ Correction des erreurs de syntaxe terminée !');
};

fixTSyntaxErrors();

#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

/**
 * Script pour scanner les textes français dans les onglets d'administration
 * qui ne sont pas encore traduits avec t()
 */

const scanAdminTabs = () => {
    console.log('🔍 Scan des textes d\'administration non traduits...');

    // Fichiers d'administration à scanner
    const adminFiles = [
        'src/layouts/AdminLayout.tsx',
        'src/pages/admin/Dashboard.tsx',
        'src/components/admin',
        'src/pages/admin'
    ];

    const textsFound = [];
    let fileCount = 0;

    // Fonction récursive pour scanner un répertoire
    const scanDirectory = (dirPath) => {
        if (!fs.existsSync(dirPath)) {
            console.log(`⚠️ Répertoire non trouvé: ${dirPath}`);
            return;
        }

        const items = fs.readdirSync(dirPath, { withFileTypes: true });

        items.forEach(item => {
            const fullPath = path.join(dirPath, item.name);

            if (item.isDirectory()) {
                scanDirectory(fullPath);
            } else if (item.isFile() && (item.name.endsWith('.tsx') || item.name.endsWith('.ts'))) {
                scanFile(fullPath);
            }
        });
    };

    // Fonction pour scanner un fichier
    const scanFile = (filePath) => {
        try {
            const content = fs.readFileSync(filePath, 'utf8');
            fileCount++;

            console.log(`📄 Scan: ${filePath}`);

            // Patterns pour détecter les textes français NON traduits
            const patterns = [
                // Texte dans les éléments JSX (pas déjà avec t())
                />([^<>]+[àâäéèêëïîôöùûüÿç][^<>]*)</gi,
                // Attributs comme placeholder, title, etc. avec texte français
                /(placeholder|title|alt|aria-label)=["']([^"']*[àâäéèêëïîôöùûüÿç][^"']*)/gi,
                // Strings avec accents français (pas dans t())
                /["']([^"']*[àâäéèêëïîôöùûüÿç][^"']*?)["']/g
            ];

            patterns.forEach((pattern, index) => {
                let match;
                while ((match = pattern.exec(content)) !== null) {
                    const text = match[1] || match[2];

                    // Ignorer si c'est déjà dans t(), import, ou commentaire
                    const beforeText = content.substring(Math.max(0, match.index - 50), match.index);
                    const afterText = content.substring(match.index, match.index + 50);

                    if (beforeText.includes('t(') ||
                        beforeText.includes('import') ||
                        beforeText.includes('//') ||
                        beforeText.includes('/*') ||
                        text.includes('src=') ||
                        text.includes('href=') ||
                        text.includes('.') && text.length < 5) {
                        continue;
                    }

                    // Nettoyer le texte
                    const cleanText = text.trim();
                    if (cleanText.length > 2 && cleanText.length < 100) {
                        const found = {
                            file: filePath.replace(__dirname + '\\', ''),
                            text: cleanText,
                            type: ['JSX content', 'Attribute', 'String'][index],
                            context: beforeText.slice(-20) + '>>>' + text + '<<<' + afterText.slice(0, 20)
                        };

                        // Éviter les doublons
                        if (!textsFound.some(existing =>
                            existing.text === found.text && existing.file === found.file)) {
                            textsFound.push(found);
                        }
                    }
                }
            });

        } catch (error) {
            console.log(`❌ Erreur lecture: ${filePath} - ${error.message}`);
        }
    };

    // Scanner les fichiers et dossiers spécifiés
    adminFiles.forEach(filePath => {
        const fullPath = path.join(__dirname, filePath);

        if (fs.existsSync(fullPath)) {
            const stat = fs.statSync(fullPath);
            if (stat.isDirectory()) {
                scanDirectory(fullPath);
            } else {
                scanFile(fullPath);
            }
        } else {
            console.log(`⚠️ Fichier/dossier non trouvé: ${filePath}`);
        }
    });

    // Afficher les résultats
    console.log(`\n📊 RÉSULTATS DU SCAN:`);
    console.log(`📁 ${fileCount} fichiers scannés`);
    console.log(`🔤 ${textsFound.length} textes français trouvés`);

    if (textsFound.length > 0) {
        console.log(`\n📝 TEXTES À TRADUIRE:`);
        textsFound.forEach((found, index) => {
            console.log(`\n${index + 1}. "${found.text}"`);
            console.log(`   📂 ${found.file}`);
            console.log(`   🏷️  ${found.type}`);
            console.log(`   💡 ${found.context}`);
        });

        // Sauvegarder dans un fichier pour traitement
        const outputFile = 'admin-tabs-scan-results.json';
        fs.writeFileSync(outputFile, JSON.stringify(textsFound, null, 2));
        console.log(`\n💾 Résultats sauvés dans: ${outputFile}`);
    }

    return textsFound;
};

// Exécuter le scan
scanAdminTabs();

#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

/**
 * Script pour remplacer automatiquement les textes français 
 * par des fonctions t() dans les fichiers d'administration - VERSION 2024
 */

const replaceAdminTextsV2 = () => {
    console.log('🔄 Remplacement des textes d\'administration par t()...');

    // Charger le mapping des traductions
    const mapping = JSON.parse(fs.readFileSync('admin-translation-mapping.json', 'utf8'));
    const scanResults = JSON.parse(fs.readFileSync('admin-tabs-scan-results.json', 'utf8'));

    let totalReplacements = 0;
    const processedFiles = new Set();

    // Grouper les résultats par fichier
    const fileGroups = {};
    scanResults.forEach(result => {
        if (!fileGroups[result.file]) {
            fileGroups[result.file] = [];
        }
        fileGroups[result.file].push(result);
    });

    // Traiter chaque fichier
    Object.keys(fileGroups).forEach(filePath => {
        const fullPath = path.join(__dirname, filePath);

        if (!fs.existsSync(fullPath)) {
            console.log(`⚠️ Fichier non trouvé: ${filePath}`);
            return;
        }

        try {
            let content = fs.readFileSync(fullPath, 'utf8');
            let fileReplacements = 0;

            console.log(`\n📄 Traitement: ${filePath}`);

            // Vérifier que useLanguage est importé
            if (!content.includes('useLanguage')) {
                // Ajouter l'import
                const importLine = "import { useLanguage } from '../../context/LanguageContext';\n";
                if (content.includes("import React")) {
                    content = content.replace(
                        /(import React.*?\n)/,
                        `$1${importLine}`
                    );
                } else {
                    content = importLine + content;
                }
                console.log(`   ➕ Ajout import useLanguage`);
            }

            // Vérifier que le hook est déclaré
            if (!content.includes('const { t }') && !content.includes('= useLanguage()')) {
                // Ajouter la déclaration du hook
                const hookDeclaration = "  const { t } = useLanguage();\n\n";
                if (content.includes('const ')) {
                    content = content.replace(
                        /(const\s+\w+.*?=.*?;?\n)/,
                        `$1${hookDeclaration}`
                    );
                } else if (content.includes('return (')) {
                    content = content.replace(
                        /(return\s*\()/,
                        `${hookDeclaration}  $1`
                    );
                }
                console.log(`   ➕ Ajout hook useLanguage()`);
            }

            // Remplacements simples et sûrs pour les textes les plus courants
            const simpleReplacements = {
                '"Résultats :"': "t('admin.resultats')",
                "'Résultats :'": "t('admin.resultats')",
                '"Création..."': "t('admin.creation.en.cours')",
                "'Création...'": "t('admin.creation.en.cours')",
                '"Créer ce Compte Admin"': "t('admin.creer.compte.admin')",
                "'Créer ce Compte Admin'": "t('admin.creer.compte.admin')",
                '"Créer Admin Par Défaut"': "t('admin.creer.admin.defaut')",
                "'Créer Admin Par Défaut'": "t('admin.creer.admin.defaut')",
                '>Résultats :<': ">{t('admin.resultats')}:<",
                '>Création...<': ">{t('admin.creation.en.cours')}<",
                '>Créer ce Compte Admin<': ">{t('admin.creer.compte.admin')}<",
            };

            Object.keys(simpleReplacements).forEach(oldText => {
                const newText = simpleReplacements[oldText];
                if (content.includes(oldText)) {
                    content = content.replace(new RegExp(escapeRegex(oldText), 'g'), newText);
                    fileReplacements++;
                    console.log(`   ✅ ${oldText} → ${newText}`);
                }
            });

            // Sauvegarder le fichier modifié
            if (fileReplacements > 0) {
                fs.writeFileSync(fullPath, content);
                console.log(`   💾 ${fileReplacements} remplacements effectués`);
                processedFiles.add(filePath);
                totalReplacements += fileReplacements;
            } else {
                console.log(`   ⚪ Aucun remplacement nécessaire`);
            }

        } catch (error) {
            console.log(`   ❌ Erreur: ${error.message}`);
        }
    });

    // Résumé
    console.log(`\n📊 RÉSUMÉ:`);
    console.log(`📁 ${processedFiles.size} fichiers modifiés`);
    console.log(`🔄 ${totalReplacements} remplacements effectués`);
    console.log(`\n🎉 Internationalisation de l'administration terminée !`);

    return {
        filesProcessed: processedFiles.size,
        totalReplacements: totalReplacements
    };
};

// Fonction utilitaire pour échapper les caractères spéciaux dans les regex
function escapeRegex(text) {
    return text.replace(/[.*+?^${}()|[\\]\\\\]/g, '\\\\$&');
}

// Exécuter le remplacement
replaceAdminTextsV2();

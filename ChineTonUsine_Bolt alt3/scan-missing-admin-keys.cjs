#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

/**
 * Scanner pour identifier les clés de traduction manquantes dans l'admin panel
 */

const scanMissingAdminKeys = () => {
    console.log('🔍 Scan des clés manquantes dans l\'admin panel...\n');

    // Charger le fichier de traductions français comme référence
    const frJsonPath = path.join(__dirname, 'src', 'locales', 'fr.json');
    let frTranslations = {};

    try {
        const frContent = fs.readFileSync(frJsonPath, 'utf8');
        const frData = JSON.parse(frContent);
        frTranslations = frData.translation || {};
    } catch (error) {
        console.error('❌ Erreur lors de la lecture du fichier français:', error);
        return;
    }

    // Dossiers à scanner dans l'admin
    const adminPaths = [
        path.join(__dirname, 'src', 'pages', 'admin'),
        path.join(__dirname, 'src', 'components', 'admin'),
        path.join(__dirname, 'src', 'layouts', 'AdminLayout.tsx')
    ];

    const missingKeys = new Set();
    const foundKeys = new Set();

    // Fonction pour extraire les clés de traduction d'un fichier
    const extractKeysFromFile = (filePath) => {
        try {
            const content = fs.readFileSync(filePath, 'utf8');

            // Pattern pour t('key') ou t("key")
            const tFunctionPattern = /t\(['"`]([^'"`]+)['"`]\)/g;
            let match;

            while ((match = tFunctionPattern.exec(content)) !== null) {
                const key = match[1];
                foundKeys.add(key);

                // Vérifier si la clé existe dans les traductions françaises
                if (!frTranslations[key]) {
                    missingKeys.add(key);
                }
            }
        } catch (error) {
            console.error(`❌ Erreur lors de la lecture de ${filePath}:`, error.message);
        }
    };

    // Scanner tous les fichiers admin
    const scanDirectory = (dirPath) => {
        if (fs.existsSync(dirPath)) {
            if (fs.statSync(dirPath).isFile()) {
                // C'est un fichier unique (AdminLayout.tsx)
                if (dirPath.endsWith('.tsx') || dirPath.endsWith('.ts')) {
                    console.log(`📄 Scanning: ${path.relative(__dirname, dirPath)}`);
                    extractKeysFromFile(dirPath);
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
                        console.log(`📄 Scanning: ${path.relative(__dirname, fullPath)}`);
                        extractKeysFromFile(fullPath);
                    }
                });
            }
        }
    };

    // Scanner tous les chemins admin
    adminPaths.forEach(adminPath => {
        scanDirectory(adminPath);
    });

    // Afficher les résultats
    console.log('\n📊 RÉSULTATS DU SCAN:');
    console.log(`🔑 Total de clés trouvées: ${foundKeys.size}`);
    console.log(`❌ Clés manquantes: ${missingKeys.size}\n`);

    if (missingKeys.size > 0) {
        console.log('📋 CLÉS MANQUANTES:');
        const sortedMissingKeys = Array.from(missingKeys).sort();
        sortedMissingKeys.forEach((key, index) => {
            console.log(`${index + 1}. "${key}"`);
        });

        // Sauvegarder les clés manquantes dans un fichier
        const missingKeysData = {
            timestamp: new Date().toISOString(),
            totalFound: foundKeys.size,
            totalMissing: missingKeys.size,
            missingKeys: sortedMissingKeys,
            allFoundKeys: Array.from(foundKeys).sort()
        };

        const outputPath = path.join(__dirname, 'admin-missing-keys.json');
        fs.writeFileSync(outputPath, JSON.stringify(missingKeysData, null, 4));
        console.log(`\n💾 Résultats sauvegardés dans: ${outputPath}`);
    } else {
        console.log('🎉 Aucune clé manquante trouvée !');
    }

    // Vérifier les clés orphelines (présentes dans les traductions mais non utilisées)
    const usedKeys = Array.from(foundKeys);
    const allTranslationKeys = Object.keys(frTranslations);
    const orphanKeys = allTranslationKeys.filter(key => !usedKeys.includes(key));

    if (orphanKeys.length > 0) {
        console.log(`\n🔍 Clés potentiellement orphelines: ${orphanKeys.length}`);
        console.log('(Clés présentes dans fr.json mais non utilisées dans l\'admin)');

        // Limiter l'affichage aux 20 premières
        const displayOrphans = orphanKeys.slice(0, 20);
        displayOrphans.forEach((key, index) => {
            console.log(`${index + 1}. "${key}"`);
        });

        if (orphanKeys.length > 20) {
            console.log(`... et ${orphanKeys.length - 20} autres`);
        }
    }

    console.log('\n✅ Scan terminé !');
};

scanMissingAdminKeys();

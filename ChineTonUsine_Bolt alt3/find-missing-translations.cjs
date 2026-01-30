const fs = require('fs');
const path = require('path');

function extractTranslationKeys(filePath) {
    try {
        const content = fs.readFileSync(filePath, 'utf8');

        // Chercher les motifs t('key'), t("key"), et les motifs plus complexes
        const patterns = [
            /t\(['"`]([^'"`]+)['"`]\)/g,  // t('key') ou t("key")
            /\{t\(['"`]([^'"`]+)['"`]\)\}/g,  // {t('key')}
        ];

        const keys = new Set();

        patterns.forEach(pattern => {
            let match;
            while ((match = pattern.exec(content)) !== null) {
                keys.add(match[1]);
            }
        });

        return Array.from(keys);
    } catch (error) {
        console.error(`Erreur lors de la lecture de ${filePath}:`, error.message);
        return [];
    }
}

function getAllTsxFiles(dir) {
    const files = [];

    function traverse(currentDir) {
        try {
            const entries = fs.readdirSync(currentDir);

            for (const entry of entries) {
                const fullPath = path.join(currentDir, entry);
                const stat = fs.statSync(fullPath);

                if (stat.isDirectory() && !entry.startsWith('.') && entry !== 'node_modules') {
                    traverse(fullPath);
                } else if (stat.isFile() && (entry.endsWith('.tsx') || entry.endsWith('.ts')) && !entry.endsWith('.d.ts')) {
                    files.push(fullPath);
                }
            }
        } catch (error) {
            console.error(`Erreur lors de la lecture du dossier ${currentDir}:`, error.message);
        }
    }

    traverse(dir);
    return files;
}

function loadExistingTranslations(localeFile) {
    try {
        const content = fs.readFileSync(localeFile, 'utf8');
        const translations = JSON.parse(content);

        // Extraire toutes les clés de manière récursive
        function extractKeys(obj, prefix = '') {
            const keys = [];
            for (const [key, value] of Object.entries(obj)) {
                const fullKey = prefix ? `${prefix}.${key}` : key;
                if (typeof value === 'object' && value !== null) {
                    keys.push(...extractKeys(value, fullKey));
                } else {
                    keys.push(fullKey);
                }
            }
            return keys;
        }

        return extractKeys(translations);
    } catch (error) {
        console.error(`Erreur lors de la lecture des traductions existantes:`, error.message);
        return [];
    }
}

// Chemins principaux
const srcDir = path.join(__dirname, 'src');
const frLocaleFile = path.join(__dirname, 'src', 'locales', 'fr.json');

console.log('🔍 Recherche des clés de traduction utilisées...');

// Obtenir tous les fichiers TypeScript/React
const tsxFiles = getAllTsxFiles(srcDir);
console.log(`📁 ${tsxFiles.length} fichiers trouvés`);

// Extraire toutes les clés utilisées
const allUsedKeys = new Set();
let fileCount = 0;

for (const file of tsxFiles) {
    const keys = extractTranslationKeys(file);
    keys.forEach(key => allUsedKeys.add(key));
    if (keys.length > 0) {
        fileCount++;
        console.log(`📄 ${path.relative(__dirname, file)}: ${keys.length} clés`);
    }
}

console.log(`\n📊 Total: ${allUsedKeys.size} clés uniques trouvées dans ${fileCount} fichiers`);

// Charger les traductions existantes
console.log('\n🔍 Chargement des traductions existantes...');
const existingKeys = loadExistingTranslations(frLocaleFile);
console.log(`📋 ${existingKeys.length} clés existantes dans fr.json`);

// Trouver les clés manquantes
const usedKeysArray = Array.from(allUsedKeys).sort();
const missingKeys = usedKeysArray.filter(key => !existingKeys.includes(key));

console.log(`\n❌ ${missingKeys.length} clés manquantes trouvées:`);

if (missingKeys.length > 0) {
    // Grouper par préfixe pour une meilleure organisation
    const keysByCategory = {};

    missingKeys.forEach(key => {
        const parts = key.split('.');
        const category = parts.length > 1 ? parts[0] : 'general';

        if (!keysByCategory[category]) {
            keysByCategory[category] = [];
        }
        keysByCategory[category].push(key);
    });

    // Afficher par catégorie
    for (const [category, keys] of Object.entries(keysByCategory)) {
        console.log(`\n📂 ${category.toUpperCase()}:`);
        keys.forEach(key => {
            console.log(`  - ${key}`);
        });
    }

    // Générer des traductions par défaut
    console.log('\n🛠️  Génération des traductions par défaut...');

    const defaultTranslations = {};

    missingKeys.forEach(key => {
        // Créer une traduction par défaut basée sur la clé
        let defaultValue = key
            .split('.')
            .pop() // Prendre la dernière partie
            .replace(/([A-Z])/g, ' $1') // Ajouter des espaces avant les majuscules
            .replace(/^./, str => str.toUpperCase()) // Première lettre en majuscule
            .replace(/\./g, ' '); // Remplacer les points par des espaces

        defaultTranslations[key] = defaultValue;
    });

    // Sauvegarder dans un fichier
    const outputFile = path.join(__dirname, 'missing-translations.json');
    fs.writeFileSync(outputFile, JSON.stringify(defaultTranslations, null, 2), 'utf8');

    console.log(`💾 Traductions par défaut sauvegardées dans: ${outputFile}`);
    console.log('\n✅ Vous pouvez maintenant copier ces traductions dans vos fichiers de locale !');

} else {
    console.log('🎉 Toutes les clés sont déjà traduites !');
}

console.log('\n📋 Résumé:');
console.log(`   - Clés utilisées: ${allUsedKeys.size}`);
console.log(`   - Clés existantes: ${existingKeys.length}`);
console.log(`   - Clés manquantes: ${missingKeys.length}`);

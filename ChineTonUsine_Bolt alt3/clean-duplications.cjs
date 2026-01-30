const fs = require('fs');
const path = require('path');

function removeDuplicateUseLanguage(filePath) {
    try {
        let content = fs.readFileSync(filePath, 'utf8');
        let modified = false;

        // Compter les occurrences de useLanguage
        const useLanguageMatches = [...content.matchAll(/const\s*\{\s*[^}]*t[^}]*\}\s*=\s*useLanguage\(\)/g)];
        const destructureMatches = [...content.matchAll(/const\s*\{\s*[^}]*\}\s*=\s*useLanguage\(\)/g)];

        if (useLanguageMatches.length > 1) {
            // Garder seulement la destructuration la plus complète
            let bestMatch = null;
            let bestMatchLength = 0;

            useLanguageMatches.forEach(match => {
                if (match[0].length > bestMatchLength) {
                    bestMatch = match;
                    bestMatchLength = match[0].length;
                }
            });

            // Supprimer toutes les autres occurrences
            useLanguageMatches.forEach(match => {
                if (match !== bestMatch) {
                    content = content.replace(match[0], '');
                    modified = true;
                }
            });

            // Nettoyer les lignes vides multiples
            content = content.replace(/\n\s*\n\s*\n/g, '\n\n');
        }

        // Supprimer les imports de useLanguage en double
        const useLanguageImports = [...content.matchAll(/const\s*\{\s*t\s*\}\s*=\s*useLanguage\(\);\s*\n/g)];
        if (useLanguageImports.length > 1) {
            // Supprimer toutes sauf la première
            for (let i = 1; i < useLanguageImports.length; i++) {
                content = content.replace(useLanguageImports[i][0], '');
                modified = true;
            }
        }

        if (modified) {
            fs.writeFileSync(filePath, content, 'utf8');
            console.log(`✅ ${path.basename(filePath)} - duplications supprimées`);
        }

        return modified;
    } catch (error) {
        console.error(`❌ Erreur avec ${filePath}:`, error.message);
        return false;
    }
}

function processDirectory(dir) {
    let totalFixed = 0;

    function processRecursive(currentDir) {
        const items = fs.readdirSync(currentDir);

        for (const item of items) {
            const fullPath = path.join(currentDir, item);
            const stat = fs.statSync(fullPath);

            if (stat.isDirectory() && !item.startsWith('.') && !['node_modules', 'dist', 'build'].includes(item)) {
                processRecursive(fullPath);
            } else if (stat.isFile() && (item.endsWith('.tsx') || item.endsWith('.jsx'))) {
                if (removeDuplicateUseLanguage(fullPath)) {
                    totalFixed++;
                }
            }
        }
    }

    processRecursive(dir);
    return totalFixed;
}

console.log('🔧 Suppression des duplications useLanguage...');
const projectDir = path.join(__dirname, 'src');
const totalFixed = processDirectory(projectDir);
console.log(`🎉 ${totalFixed} fichiers nettoyés !`);

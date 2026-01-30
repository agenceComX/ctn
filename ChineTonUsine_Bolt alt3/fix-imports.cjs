const fs = require('fs');
const path = require('path');

function fixImportPaths(filePath) {
    try {
        let content = fs.readFileSync(filePath, 'utf8');
        let modified = false;

        // Corriger les chemins d'import incorrects pour LanguageContext
        const currentDir = path.dirname(filePath);
        const srcDir = path.resolve(__dirname, 'src');
        const relativePath = path.relative(currentDir, path.join(srcDir, 'context', 'LanguageContext'));
        const correctImportPath = relativePath.replace(/\\/g, '/');

        // Supprimer les imports en double
        const lines = content.split('\n');
        const importLines = [];
        const otherLines = [];
        const seenImports = new Set();

        lines.forEach(line => {
            if (line.trim().startsWith('import') && line.includes('LanguageContext')) {
                const normalizedLine = line.trim();
                if (!seenImports.has(normalizedLine)) {
                    seenImports.add(normalizedLine);
                    // Corriger le chemin si nécessaire
                    if (line.includes('../context/LanguageContext') || line.includes('./context/LanguageContext')) {
                        importLines.push(line);
                    } else {
                        // Corriger le chemin incorrect
                        const fixedLine = line.replace(/from ['"][^'"]*LanguageContext['"]/, `from '${correctImportPath}'`);
                        importLines.push(fixedLine);
                        modified = true;
                    }
                } else {
                    modified = true; // Skip duplicate
                }
            } else {
                otherLines.push(line);
            }
        });

        if (modified) {
            content = [...importLines, ...otherLines].join('\n');
            fs.writeFileSync(filePath, content, 'utf8');
            console.log(`✅ ${path.relative(srcDir, filePath)} - imports corrigés`);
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
                if (fixImportPaths(fullPath)) {
                    totalFixed++;
                }
            }
        }
    }

    processRecursive(dir);
    return totalFixed;
}

console.log('🔧 Correction des chemins d\'imports...');
const projectDir = path.join(__dirname, 'src');
const totalFixed = processDirectory(projectDir);
console.log(`🎉 ${totalFixed} fichiers corrigés !`);

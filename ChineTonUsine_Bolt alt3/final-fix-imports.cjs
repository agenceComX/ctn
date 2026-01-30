const fs = require('fs');
const path = require('path');

function fixAllImportPaths() {
    const srcDir = path.join(__dirname, 'src');
    let totalFixed = 0;

    function walkDirectory(dir) {
        const items = fs.readdirSync(dir);

        for (const item of items) {
            const fullPath = path.join(dir, item);
            const stat = fs.statSync(fullPath);

            if (stat.isDirectory() && !item.startsWith('.') && !['node_modules', 'dist', 'build'].includes(item)) {
                walkDirectory(fullPath);
            } else if (item.endsWith('.tsx') || item.endsWith('.jsx')) {
                const relativePath = path.relative(srcDir, fullPath).replace(/\\/g, '/');
                if (fixImportInFile(fullPath, relativePath)) {
                    totalFixed++;
                }
            }
        }
    }

    function fixImportInFile(filePath, relativePath) {
        try {
            let content = fs.readFileSync(filePath, 'utf8');
            const originalContent = content;

            // Déterminer le chemin correct basé sur la localisation du fichier
            let correctPath;

            if (relativePath.startsWith('pages/admin/')) {
                correctPath = '../../context/LanguageContext';
            } else if (relativePath.startsWith('pages/supplier/')) {
                correctPath = '../../context/LanguageContext';
            } else if (relativePath.startsWith('components/influencer/')) {
                correctPath = '../../context/LanguageContext';
            } else if (relativePath.startsWith('components/')) {
                correctPath = '../context/LanguageContext';
            } else if (relativePath.startsWith('pages/')) {
                correctPath = '../context/LanguageContext';
            } else if (relativePath.startsWith('context/')) {
                if (relativePath === 'context/LanguageContext.tsx') {
                    // Supprimer l'auto-import dans le fichier lui-même
                    content = content.replace(/import\s*\{\s*useLanguage\s*\}\s*from\s*['"][^'"]*LanguageContext['"];\s*\n?/g, '');
                    if (content !== originalContent) {
                        fs.writeFileSync(filePath, content, 'utf8');
                        console.log(`✅ ${relativePath} - auto-import supprimé`);
                        return true;
                    }
                    return false;
                } else {
                    correctPath = './LanguageContext';
                }
            } else {
                // Fichiers à la racine de src
                correctPath = './context/LanguageContext';
            }

            if (correctPath) {
                // Remplacer tous les imports incorrects avec le bon chemin
                const incorrectPatterns = [
                    '../context/LanguageContext',
                    './context/LanguageContext',
                    '../../context/LanguageContext',
                    'context/LanguageContext'
                ];

                let modified = false;
                incorrectPatterns.forEach(incorrect => {
                    const pattern = new RegExp(`from\\s*['"]${incorrect.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}['"]`, 'g');
                    if (pattern.test(content) && incorrect !== correctPath) {
                        content = content.replace(pattern, `from '${correctPath}'`);
                        modified = true;
                    }
                });

                if (modified) {
                    fs.writeFileSync(filePath, content, 'utf8');
                    console.log(`✅ ${relativePath} - chemin corrigé vers ${correctPath}`);
                    return true;
                }
            }

            return false;
        } catch (error) {
            console.error(`❌ Erreur avec ${filePath}:`, error.message);
            return false;
        }
    }

    walkDirectory(srcDir);
    console.log(`\n🎉 ${totalFixed} fichiers corrigés !`);
}

console.log('🔧 Correction finale de tous les chemins d\'imports...');
fixAllImportPaths();

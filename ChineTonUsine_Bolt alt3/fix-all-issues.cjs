const fs = require('fs');
const path = require('path');

function fixAllStructuralIssues(filePath) {
    try {
        let content = fs.readFileSync(filePath, 'utf8');
        let modified = false;
        let originalContent = content;

        // 1. Corriger les useLanguage() insérés dans les objets/données
        const objectPattern = /(\w+:\s*['"'][^'"]*['"],?\s*)\s*const\s*\{\s*t\s*\}\s*=\s*useLanguage\(\);\s*/g;
        if (objectPattern.test(content)) {
            content = content.replace(objectPattern, '$1');
            modified = true;
        }

        // 2. Corriger les useLanguage() dans les propriétés d'objets
        const propPattern = /(\w+:\s*\{)\s*const\s*\{\s*t\s*\}\s*=\s*useLanguage\(\);\s*/g;
        if (propPattern.test(content)) {
            content = content.replace(propPattern, '$1');
            modified = true;
        }

        // 3. Corriger les balises fermantes cassées
        const tagFixes = [
            { from: /(\w+)\/div>/g, to: '$1</div>' },
            { from: /(\w+)\/button>/g, to: '$1</button>' },
            { from: /(\w+)\/span>/g, to: '$1</span>' },
            { from: /(\w+)\/p>/g, to: '$1</p>' },
            { from: /(\w+)\/a>/g, to: '$1</a>' },
            { from: /(\w+)\/li>/g, to: '$1</li>' },
            { from: /(\w+)\/option>/g, to: '$1</option>' },
            { from: /(\w+)<\/h\$2>/g, to: '$1</h4>' },
            { from: /(\w+)\/h[1-6]>/g, to: '$1</h4>' },
        ];

        tagFixes.forEach(fix => {
            if (fix.from.test(content)) {
                content = content.replace(fix.from, fix.to);
                modified = true;
            }
        });

        // 4. Corriger les types Promise cassés
        if (content.includes("{t('promise')}")) {
            content = content.replace(/\{t\('promise'\)\}/g, 'Promise');
            modified = true;
        }

        // 5. Ajouter useLanguage() au bon endroit si le fichier en a besoin
        if (content.includes('t(') && !content.includes('const { t } = useLanguage()')) {
            // Trouver le début du composant
            const componentMatch = content.match(/(const\s+\w+.*?=.*?(?:\(\{[^}]*\}\)|.)*?\s*=>\s*\{|function\s+\w+.*?\s*\{)/);
            if (componentMatch) {
                const insertIndex = componentMatch.index + componentMatch[0].length;
                const hookDeclaration = "\n  const { t } = useLanguage();\n";
                content = content.slice(0, insertIndex) + hookDeclaration + content.slice(insertIndex);
                modified = true;
            }
        }

        // 6. Assurer que l'import useLanguage existe si nécessaire
        if (content.includes('t(') && !content.includes("from '../context/LanguageContext'")) {
            const importMatch = content.match(/^import.*?from ['"][^'"]*['"];/gm);
            if (importMatch && importMatch.length > 0) {
                const lastImport = importMatch[importMatch.length - 1];
                const importIndex = content.indexOf(lastImport) + lastImport.length;
                const newImport = "\nimport { useLanguage } from '../context/LanguageContext';";
                content = content.slice(0, importIndex) + newImport + content.slice(importIndex);
                modified = true;
            }
        }

        if (modified && originalContent !== content) {
            fs.writeFileSync(filePath, content, 'utf8');
            console.log(`✅ ${path.basename(filePath)} corrigé`);
        }

        return modified;
    } catch (error) {
        console.error(`❌ Erreur avec ${filePath}:`, error.message);
        return false;
    }
}

function processAllFiles() {
    const srcDir = path.join(__dirname, 'src');
    let totalFixed = 0;

    function walkDir(dir) {
        const files = fs.readdirSync(dir);

        for (const file of files) {
            const fullPath = path.join(dir, file);
            const stat = fs.statSync(fullPath);

            if (stat.isDirectory() && !file.startsWith('.') && !['node_modules', 'dist', 'build'].includes(file)) {
                walkDir(fullPath);
            } else if (file.endsWith('.tsx') || file.endsWith('.jsx')) {
                if (fixAllStructuralIssues(fullPath)) {
                    totalFixed++;
                }
            }
        }
    }

    walkDir(srcDir);
    console.log(`\n🎉 ${totalFixed} fichiers corrigés au total !`);
}

console.log('🔧 Correction complète de tous les problèmes structurels...');
processAllFiles();

const fs = require('fs');
const path = require('path');

function fixBrokenJSXTags(filePath) {
    try {
        let content = fs.readFileSync(filePath, 'utf8');
        let modified = false;
        let originalContent = content;

        // Patterns pour corriger les balises JSX cassées
        const fixes = [
            // Balises fermantes cassées avec ./ au lieu de </
            { pattern: /([a-zA-ZÀ-ÿ\s]+)\.\/button>/g, replacement: '{t(\'$1\')}</button>' },
            { pattern: /([a-zA-ZÀ-ÿ\s]+)\.\/span>/g, replacement: '{t(\'$1\')}</span>' },
            { pattern: /([a-zA-ZÀ-ÿ\s]+)\.\/div>/g, replacement: '{t(\'$1\')}</div>' },
            { pattern: /([a-zA-ZÀ-ÿ\s]+)\.\/p>/g, replacement: '{t(\'$1\')}</p>' },
            { pattern: /([a-zA-ZÀ-ÿ\s]+)\.\/h[1-6]>/g, replacement: '{t(\'$1\')}</h4>' },
            { pattern: /([a-zA-ZÀ-ÿ\s]+)\.\/a>/g, replacement: '{t(\'$1\')}</a>' },
            { pattern: /([a-zA-ZÀ-ÿ\s]+)\.\/label>/g, replacement: '{t(\'$1\')}</label>' },
            { pattern: /([a-zA-ZÀ-ÿ\s]+)\.\/li>/g, replacement: '{t(\'$1\')}</li>' },
            { pattern: /([a-zA-ZÀ-ÿ\s]+)\.\/option>/g, replacement: '{t(\'$1\')}</option>' },

            // Corriger les clés de traduction avec des points en trop
            { pattern: /t\('([^']+)\.'\)/g, replacement: 't(\'$1\')' },

            // Corriger les textes simples suivis de ./tag>
            { pattern: />([a-zA-ZÀ-ÿ\s\.]+)\.\/(\w+)>/g, replacement: '>{t(\'$1\')}</$2>' },
        ];

        fixes.forEach(fix => {
            const beforeReplace = content;
            content = content.replace(fix.pattern, fix.replacement);
            if (content !== beforeReplace) {
                modified = true;
            }
        });

        if (modified && content !== originalContent) {
            fs.writeFileSync(filePath, content, 'utf8');
            const relativePath = path.relative(path.join(__dirname, 'src'), filePath);
            console.log(`✅ ${relativePath} - balises JSX corrigées`);
            return true;
        }

        return false;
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
                if (fixBrokenJSXTags(fullPath)) {
                    totalFixed++;
                }
            }
        }
    }

    walkDir(srcDir);
    console.log(`\n🎉 ${totalFixed} fichiers corrigés !`);
}

console.log('🔧 Correction des balises JSX cassées...');
processAllFiles();

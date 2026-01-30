const fs = require('fs');
const path = require('path');

function fixDoubleFunctionArrows() {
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
                if (fixFileDoubleArrows(fullPath)) {
                    totalFixed++;
                }
            }
        }
    }

    function fixFileDoubleArrows(filePath) {
        try {
            let content = fs.readFileSync(filePath, 'utf8');
            const originalContent = content;

            // Corriger les cas où useLanguage() a un double => {
            const pattern = /const\s*\{\s*t\s*\}\s*=\s*useLanguage\(\);\s*=>\s*\{/g;
            if (pattern.test(content)) {
                content = content.replace(pattern, 'const { t } = useLanguage();');

                // Corriger l'indentation qui suit si nécessaire
                content = content.replace(/const \{ t \} = useLanguage\(\);\s+(\s+)([^{])/g, 'const { t } = useLanguage();\n  $2');
            }

            if (content !== originalContent) {
                fs.writeFileSync(filePath, content, 'utf8');
                const relativePath = path.relative(path.join(__dirname, 'src'), filePath);
                console.log(`✅ ${relativePath} - double => corrigé`);
                return true;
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

console.log('🔧 Correction des doubles => { ...');
fixDoubleFunctionArrows();

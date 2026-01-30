const fs = require('fs');
const path = require('path');

function fixComponentStructure(filePath) {
    try {
        let content = fs.readFileSync(filePath, 'utf8');
        let modified = false;

        // Corriger les cas où useLanguage() est inséré dans les props de composants
        const badPattern1 = /const\s+(\w+).*?=\s*\(\{\s*const\s*\{\s*t\s*\}\s*=\s*useLanguage\(\);\s*([^}]*)\}\)/g;
        if (badPattern1.test(content)) {
            content = content.replace(badPattern1, (match, componentName, props) => {
                return `const ${componentName} = ({ ${props.trim()} }) => {\n  const { t } = useLanguage();`;
            });
            modified = true;
        }

        // Corriger les cas où les props sont cassées
        const badPattern2 = /const\s+(\w+)\s*=\s*\(\{\s*const\s*\{\s*t\s*\}\s*=\s*useLanguage\(\);\s*/g;
        if (badPattern2.test(content)) {
            content = content.replace(badPattern2, `const $1 = ({ `) + `
  const { t } = useLanguage();`;
            modified = true;
        }

        // Corriger les types Promise cassés
        content = content.replace(/\{t\('promise'\)\}/g, 'Promise');
        if (content.includes("{t('promise')}")) {
            modified = true;
        }

        // Corriger les types génériques cassés
        content = content.replace(/\{t\('([^']+)'\)\}</g, '$1');

        if (modified) {
            fs.writeFileSync(filePath, content, 'utf8');
            console.log(`✅ Corrigé: ${path.basename(filePath)}`);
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
                if (fixComponentStructure(fullPath)) {
                    totalFixed++;
                }
            }
        }
    }

    processRecursive(dir);
    return totalFixed;
}

console.log('🔧 Correction des erreurs de structure...');
const projectDir = path.join(__dirname, 'src');
const totalFixed = processDirectory(projectDir);
console.log(`🎉 ${totalFixed} fichiers corrigés !`);

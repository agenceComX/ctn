const fs = require('fs');
const path = require('path');

function fixBrokenTags(filePath) {
    try {
        let content = fs.readFileSync(filePath, 'utf8');
        let modified = false;

        // Corriger les balises fermantes cassées
        const patterns = [
            { from: /(\w+)\/div>/g, to: '$1</div>' },
            { from: /(\w+)\/button>/g, to: '$1</button>' },
            { from: /(\w+)\/span>/g, to: '$1</span>' },
            { from: /(\w+)\/p>/g, to: '$1</p>' },
            { from: /(\w+)\/h[1-6]>/g, to: '$1</h$2>' },
            { from: /(\w+)\/a>/g, to: '$1</a>' },
            { from: /(\w+)\/li>/g, to: '$1</li>' },
            { from: /(\w+)\/td>/g, to: '$1</td>' },
            { from: /(\w+)\/th>/g, to: '$1</th>' },
            { from: /(\w+)\/label>/g, to: '$1</label>' },
        ];

        patterns.forEach(pattern => {
            if (pattern.from.test(content)) {
                content = content.replace(pattern.from, pattern.to);
                modified = true;
            }
        });

        // Corriger les balises ouvertes avec des caractères manqués
        content = content.replace(/className="([^"]*)"([^>]*)/g, 'className="$1"$2');

        if (modified) {
            fs.writeFileSync(filePath, content, 'utf8');
            console.log(`✅ Corrigé les balises: ${path.basename(filePath)}`);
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
                if (fixBrokenTags(fullPath)) {
                    totalFixed++;
                }
            }
        }
    }

    processRecursive(dir);
    return totalFixed;
}

console.log('🔧 Correction des balises HTML cassées...');
const projectDir = path.join(__dirname, 'src');
const totalFixed = processDirectory(projectDir);
console.log(`🎉 ${totalFixed} fichiers corrigés !`);

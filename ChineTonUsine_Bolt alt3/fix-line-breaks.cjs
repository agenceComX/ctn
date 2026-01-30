const fs = require('fs');
const path = require('path');
const glob = require('glob');

console.log('🔧 CORRECTION FINALE - SAUTS DE LIGNE DANS t()');
console.log('='.repeat(60));

// Trouver tous les fichiers TypeScript et TSX
const files = glob.sync('src/**/*.{ts,tsx}', { cwd: __dirname });

let totalFixes = 0;
let processedFiles = 0;

files.forEach(relativePath => {
    const fullPath = path.join(__dirname, relativePath);

    try {
        if (!fs.existsSync(fullPath)) return;

        let content = fs.readFileSync(fullPath, 'utf8');
        let fixCount = 0;
        const fileName = path.basename(fullPath);

        // Pattern pour détecter les sauts de ligne dans t()
        const pattern = />{t\('([^']*)\n\s*([^']*)'\)}<\/Button>/g;
        const beforeContent = content;

        content = content.replace(pattern, (match, part1, part2) => {
            fixCount++;
            return `>{t('${part1.trim()}${part2.trim()}')}</Button>`;
        });

        // Pattern pour les autres cas avec sauts de ligne
        const pattern2 = />{t\('\s*\n\s*([^']+)'\)}</g;
        content = content.replace(pattern2, (match, text) => {
            fixCount++;
            return `>{t('${text.trim()}')}<`;
        });

        // Pattern pour placeholder avec sauts de ligne
        const pattern3 = /placeholder=\{t\('\s*\n\s*([^']+)'\)\}/g;
        content = content.replace(pattern3, (match, text) => {
            fixCount++;
            return `placeholder={t('${text.trim()}')}`;
        });

        if (fixCount > 0) {
            fs.writeFileSync(fullPath, content, 'utf8');
            console.log(`✅ ${fileName}: ${fixCount} corrections appliquées`);
            processedFiles++;
            totalFixes += fixCount;
        }

    } catch (error) {
        console.error(`❌ Erreur avec ${relativePath}:`, error.message);
    }
});

console.log('\n' + '='.repeat(60));
console.log('🎉 CORRECTION TERMINÉE !');
console.log(`📁 Fichiers corrigés: ${processedFiles}`);
console.log(`🔧 Total des corrections: ${totalFixes}`);

if (totalFixes > 0) {
    console.log('\n✨ Tous les sauts de ligne dans t() ont été corrigés !');
} else {
    console.log('\n✅ Aucun saut de ligne détecté.');
}

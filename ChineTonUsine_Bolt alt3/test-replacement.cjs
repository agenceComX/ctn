const fs = require('fs');
const path = require('path');

// Copier un fichier pour le test
const testFile = path.join(__dirname, 'src/pages/NotFoundPage.tsx');
const backupFile = path.join(__dirname, 'NotFoundPage_backup.tsx');

if (fs.existsSync(testFile)) {
    // Créer une sauvegarde
    fs.copyFileSync(testFile, backupFile);

    console.log('✅ Sauvegarde créée: NotFoundPage_backup.tsx');
    console.log('\n📄 Contenu original:');
    console.log(fs.readFileSync(testFile, 'utf8').substring(0, 500) + '...');

    // Appliquer les transformations
    const { autoReplaceTexts } = require('./auto-replace-texts.cjs');

    console.log('\n🔄 Application des transformations...\n');

    // Test sur un seul fichier
    const { replaceHardcodedTexts } = require('./auto-replace-texts.cjs');

} else {
    console.log('❌ Fichier de test non trouvé');
}

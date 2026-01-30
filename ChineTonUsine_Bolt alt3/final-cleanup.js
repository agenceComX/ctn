// Script de nettoyage final des analyses
import fs from 'fs';

console.log('🧹 Nettoyage final des scripts d\'analyse...');

const filesToRemove = [
    'analyze-login-translations.js',
    'add-login-missing-translations.js',
    'analyze-all-auth-translations.js'
];

let removedCount = 0;

filesToRemove.forEach(file => {
    try {
        if (fs.existsSync(file)) {
            fs.unlinkSync(file);
            console.log(`🗑️  Supprimé: ${file}`);
            removedCount++;
        }
    } catch (error) {
        console.error(`❌ Erreur lors de la suppression de ${file}:`, error.message);
    }
});

console.log(`\n✅ Nettoyage terminé: ${removedCount} fichier(s) supprimé(s).`);

// Auto-suppression de ce script
setTimeout(() => {
    try {
        fs.unlinkSync('final-cleanup.js');
        console.log('🗑️  Script de nettoyage final auto-supprimé.');
    } catch (error) {
        console.log('⚠️  Veuillez supprimer manuellement ce script.');
    }
}, 1000);

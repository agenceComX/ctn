import { readFileSync, writeFileSync } from 'fs';

console.log('🧹 Nettoyage du ClientDashboard.tsx...');

const filePath = 'src/pages/ClientDashboard.tsx';

try {
    let content = readFileSync(filePath, 'utf8');

    // Supprimer les références à setRefreshing
    content = content.replace(/setRefreshing\(true\);/g, '');
    content = content.replace(/setRefreshing\(false\);/g, '');

    // Supprimer les fonctions de test inutilisées
    const functionsToRemove = [
        'handleTestFirebaseDirect',
        'handleForceSyncQuote',
        'handleCompleteDiagnostic',
        'handleTestRealTimeSync',
        'handleDiagnosticQuote',
        'handleDiagnoseFirebase'
    ];

    functionsToRemove.forEach(funcName => {
        // Pattern pour supprimer une fonction complète
        const pattern = new RegExp(`\\s*const ${funcName} = async?\\s*\\([^)]*\\)\\s*=>\\s*{[\\s\\S]*?};`, 'g');
        content = content.replace(pattern, '');

        // Pattern alternatif pour les fonctions sans async
        const pattern2 = new RegExp(`\\s*const ${funcName} = \\([^)]*\\)\\s*=>\\s*{[\\s\\S]*?};`, 'g');
        content = content.replace(pattern2, '');
    });

    // Corriger les erreurs TypeScript
    content = content.replace(/error\.message/g, '(error as Error).message');
    content = content.replace(/error\.stack/g, '(error as Error).stack');
    content = content.replace(/currentUser\.displayName/g, '(currentUser as any).displayName');

    // Supprimer les paramètres inutilisés
    content = content.replace(/const handleQuoteUpdate = \(event: CustomEvent\) => {/, 'const handleQuoteUpdate = (_event: CustomEvent) => {');

    // Nettoyer les lignes vides en trop
    content = content.replace(/\n\s*\n\s*\n/g, '\n\n');

    writeFileSync(filePath, content, 'utf8');
    console.log('✅ Nettoyage terminé avec succès');

} catch (error) {
    console.error('❌ Erreur lors du nettoyage:', error);
}

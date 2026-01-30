// Vérification finale des nouvelles traductions ajoutées
import fs from 'fs';
import path from 'path';

console.log('🔍 Vérification finale des nouvelles traductions...\n');

const newKeys = [
    'orContinueWith',
    'continueWithGoogle',
    'dontHaveAccount',
    'createAccount',
    'bySigningUp',
    'termsOfService',
    'andOurPrivacyPolicy'
];

const languages = ['fr', 'en', 'es', 'ar', 'zh', 'pt', 'nl'];

console.log('📋 Nouvelles clés à vérifier:');
newKeys.forEach((key, index) => {
    console.log(`  ${index + 1}. ${key}`);
});
console.log('');

let allComplete = true;

languages.forEach(lang => {
    const filePath = path.join('src/locales', `${lang}.json`);

    try {
        const fileContent = fs.readFileSync(filePath, 'utf8');
        const data = JSON.parse(fileContent);

        const missing = newKeys.filter(key => !data.translation || !data.translation[key]);
        const present = newKeys.filter(key => data.translation && data.translation[key]);

        console.log(`🏷️  ${lang}.json:`);
        console.log(`   ✅ ${present.length}/${newKeys.length} nouvelles clés présentes`);

        if (missing.length > 0) {
            console.log(`   ❌ Manquantes: ${missing.join(', ')}`);
            allComplete = false;
        } else {
            console.log('   🎉 Toutes les nouvelles clés présentes !');

            // Afficher quelques traductions pour validation
            console.log('   📝 Exemples:');
            console.log(`     • orContinueWith: "${data.translation.orContinueWith}"`);
            console.log(`     • createAccount: "${data.translation.createAccount}"`);
        }
        console.log('');

    } catch (error) {
        console.error(`❌ Erreur pour ${lang}.json:`, error.message);
        allComplete = false;
    }
});

console.log('='.repeat(50));
if (allComplete) {
    console.log('🎉 SUCCÈS ! Toutes les nouvelles traductions ont été ajoutées !');
    console.log('🌍 Disponibles dans les 7 langues : FR, EN, ES, AR, ZH, PT, NL');
    console.log('🚀 Prêt à être utilisé dans l\'interface !');
} else {
    console.log('⚠️  Il reste des traductions à ajouter...');
}
console.log('='.repeat(50));

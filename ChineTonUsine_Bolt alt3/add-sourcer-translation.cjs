const fs = require('fs');
const path = require('path');

// Ajouter la traduction manquante pour "Sourcer"
const sourcerTranslations = {
    fr: { 'role.sourcer': 'Sourcer' },
    en: { 'role.sourcer': 'Sourcer' },
    es: { 'role.sourcer': 'Sourcer' },
    ar: { 'role.sourcer': 'سورسر' },
    zh: { 'role.sourcer': '采购员' },
    pt: { 'role.sourcer': 'Sourcer' },
    nl: { 'role.sourcer': 'Sourcer' }
};

console.log('🔄 AJOUT TRADUCTION SOURCER...');

// Ajouter la traduction à tous les fichiers de langue
Object.keys(sourcerTranslations).forEach(lang => {
    const filePath = path.join(__dirname, `src/locales/${lang}.json`);

    try {
        const translations = JSON.parse(fs.readFileSync(filePath, 'utf8'));

        // Fusionner les nouvelles traductions
        const updatedTranslations = { ...translations, ...sourcerTranslations[lang] };

        fs.writeFileSync(filePath, JSON.stringify(updatedTranslations, null, 2), 'utf8');
        console.log(`✅ ${lang}.json mis à jour`);
    } catch (error) {
        console.error(`❌ Erreur lors de la mise à jour de ${lang}.json:`, error.message);
    }
});

// Maintenant mettre à jour DashboardPage.tsx pour remplacer "Sourcer" par t('role.sourcer')
const dashboardPath = path.join(__dirname, 'src/pages/admin/DashboardPage.tsx');

try {
    let content = fs.readFileSync(dashboardPath, 'utf8');
    content = content.replace(/label: 'Sourcer'/g, "label: t('role.sourcer')");
    fs.writeFileSync(dashboardPath, content, 'utf8');
    console.log('✅ DashboardPage.tsx mis à jour pour Sourcer');
} catch (error) {
    console.error('❌ Erreur lors de la mise à jour:', error.message);
}

console.log('✨ Traduction Sourcer ajoutée !');

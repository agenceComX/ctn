#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

/**
 * Script pour ajouter la traduction manquante 'rechercher.par.nom.email.ou.localisation'
 */

const addMissingTranslation = () => {
    console.log('🔧 Ajout de la traduction manquante...');

    const translations = {
        'fr.json': 'Rechercher par nom, email ou localisation...',
        'en.json': 'Search by name, email or location...',
        'es.json': 'Buscar por nombre, email o ubicación...',
        'ar.json': 'البحث بالاسم أو البريد الإلكتروني أو الموقع...',
        'zh.json': '按姓名、电子邮件或位置搜索...',
        'pt.json': 'Pesquisar por nome, email ou localização...',
        'nl.json': 'Zoeken op naam, email of locatie...'
    };

    Object.entries(translations).forEach(([filename, translation]) => {
        const filePath = path.join(__dirname, 'src', 'locales', filename);

        if (fs.existsSync(filePath)) {
            try {
                const content = fs.readFileSync(filePath, 'utf8');
                const data = JSON.parse(content);

                // Ajouter la traduction si elle n'existe pas
                if (!data.translation['rechercher.par.nom.email.ou.localisation']) {
                    data.translation['rechercher.par.nom.email.ou.localisation'] = translation;
                    fs.writeFileSync(filePath, JSON.stringify(data, null, 4));
                    console.log(`✅ ${filename} - Traduction ajoutée`);
                } else {
                    console.log(`⚪ ${filename} - Traduction déjà présente`);
                }
            } catch (error) {
                console.error(`❌ Erreur pour ${filename}:`, error);
            }
        }
    });

    console.log('🎉 Traductions mises à jour !');
};

addMissingTranslation();

#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

/**
 * Script pour corriger la structure JSON des traductions
 * Déplace toutes les clés en dehors de "translation" à l'intérieur
 */

const fixJsonStructure = () => {
    const frJsonPath = path.join(__dirname, 'src', 'locales', 'fr.json');

    console.log('🔧 Correction de la structure JSON française...');

    try {
        // Lire le fichier actuel
        const currentContent = fs.readFileSync(frJsonPath, 'utf8');
        const data = JSON.parse(currentContent);

        // Créer une nouvelle structure propre
        const newStructure = {
            translation: {}
        };

        // Copier tout dans translation
        if (data.translation) {
            Object.assign(newStructure.translation, data.translation);
        }

        // Déplacer toutes les autres clés dans translation
        Object.keys(data).forEach(key => {
            if (key !== 'translation') {
                newStructure.translation[key] = data[key];
            }
        });

        // Sauvegarder le fichier corrigé
        fs.writeFileSync(frJsonPath, JSON.stringify(newStructure, null, 4));

        console.log('✅ Structure JSON corrigée !');
        console.log(`📊 Total de clés dans translation: ${Object.keys(newStructure.translation).length}`);

    } catch (error) {
        console.error('❌ Erreur lors de la correction:', error);
    }
};

fixJsonStructure();

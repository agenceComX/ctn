#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

/**
 * Script pour ajouter les traductions manquantes pour SuppliersPage
 */

const addSupplierTranslations = () => {
    console.log('🔧 Ajout des traductions pour SuppliersPage...');

    const translations = {
        'fr.json': {
            'electronique': 'Électronique',
            'vetements': 'Vêtements',
            'beaute': 'Beauté',
            'cosmetiques': 'Cosmétiques'
        },
        'en.json': {
            'electronique': 'Electronics',
            'vetements': 'Clothing',
            'beaute': 'Beauty',
            'cosmetiques': 'Cosmetics'
        },
        'es.json': {
            'electronique': 'Electrónicos',
            'vetements': 'Ropa',
            'beaute': 'Belleza',
            'cosmetiques': 'Cosméticos'
        },
        'ar.json': {
            'electronique': 'إلكترونيات',
            'vetements': 'ملابس',
            'beaute': 'جمال',
            'cosmetiques': 'مستحضرات التجميل'
        },
        'zh.json': {
            'electronique': '电子产品',
            'vetements': '服装',
            'beaute': '美容',
            'cosmetiques': '化妆品'
        },
        'pt.json': {
            'electronique': 'Eletrônicos',
            'vetements': 'Roupas',
            'beaute': 'Beleza',
            'cosmetiques': 'Cosméticos'
        },
        'nl.json': {
            'electronique': 'Elektronica',
            'vetements': 'Kleding',
            'beaute': 'Schoonheid',
            'cosmetiques': 'Cosmetica'
        }
    };

    Object.entries(translations).forEach(([filename, translationSet]) => {
        const filePath = path.join(__dirname, 'src', 'locales', filename);

        if (fs.existsSync(filePath)) {
            try {
                const content = fs.readFileSync(filePath, 'utf8');
                const data = JSON.parse(content);

                let added = 0;
                Object.entries(translationSet).forEach(([key, translation]) => {
                    if (!data.translation[key]) {
                        data.translation[key] = translation;
                        added++;
                    }
                });

                if (added > 0) {
                    fs.writeFileSync(filePath, JSON.stringify(data, null, 4));
                    console.log(`✅ ${filename} - ${added} traductions ajoutées`);
                } else {
                    console.log(`⚪ ${filename} - Traductions déjà présentes`);
                }
            } catch (error) {
                console.error(`❌ Erreur pour ${filename}:`, error);
            }
        }
    });

    console.log('🎉 Traductions de SuppliersPage mises à jour !');
};

addSupplierTranslations();

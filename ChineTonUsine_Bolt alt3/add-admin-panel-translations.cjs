#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

/**
 * Script pour ajouter les traductions manquantes de l'admin panel
 */

const addAdminPanelTranslations = () => {
    console.log('🔧 Ajout des traductions manquantes admin panel...');

    const translations = {
        'fr.json': {
            'admin.panel': 'Panel Admin',
            'version': 'v1.0',
            'vue.d.ensemble': 'Vue d\'ensemble',
            'utilisateurs': 'Utilisateurs'
        },
        'en.json': {
            'admin.panel': 'Admin Panel',
            'version': 'v1.0',
            'vue.d.ensemble': 'Overview',
            'utilisateurs': 'Users'
        },
        'es.json': {
            'admin.panel': 'Panel de Administrador',
            'version': 'v1.0',
            'vue.d.ensemble': 'Resumen',
            'utilisateurs': 'Usuarios'
        },
        'ar.json': {
            'admin.panel': 'لوحة الإدارة',
            'version': 'الإصدار 1.0',
            'vue.d.ensemble': 'نظرة عامة',
            'utilisateurs': 'المستخدمون'
        },
        'zh.json': {
            'admin.panel': '管理面板',
            'version': 'v1.0',
            'vue.d.ensemble': '概览',
            'utilisateurs': '用户'
        },
        'pt.json': {
            'admin.panel': 'Painel Admin',
            'version': 'v1.0',
            'vue.d.ensemble': 'Visão Geral',
            'utilisateurs': 'Usuários'
        },
        'nl.json': {
            'admin.panel': 'Admin Paneel',
            'version': 'v1.0',
            'vue.d.ensemble': 'Overzicht',
            'utilisateurs': 'Gebruikers'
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

    console.log('🎉 Traductions admin panel ajoutées !');
};

addAdminPanelTranslations();

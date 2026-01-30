#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

/**
 * Générateur automatique pour les clés manquantes de l'admin panel
 */

const generateMissingAdminTranslations = () => {
    console.log('🔧 Génération des traductions manquantes...\n');

    // Charger les clés manquantes
    const missingKeysPath = path.join(__dirname, 'admin-missing-keys.json');
    let missingKeysData;

    try {
        const content = fs.readFileSync(missingKeysPath, 'utf8');
        missingKeysData = JSON.parse(content);
    } catch (error) {
        console.error('❌ Impossible de lire admin-missing-keys.json. Exécutez d\'abord scan-missing-admin-keys.cjs');
        return;
    }

    // Traductions manuelles pour les clés importantes
    const manualTranslations = {
        // Clés admin essentielles
        'admin.creation.en.cours': {
            fr: 'Création en cours...',
            en: 'Creating...',
            es: 'Creando...',
            ar: 'إنشاء...',
            zh: '创建中...',
            pt: 'Criando...',
            nl: 'Aanmaken...'
        },
        'admin.creer.compte.admin': {
            fr: 'Créer ce Compte Admin',
            en: 'Create this Admin Account',
            es: 'Crear esta Cuenta de Administrador',
            ar: 'إنشاء حساب المشرف هذا',
            zh: '创建此管理员账户',
            pt: 'Criar esta Conta de Administrador',
            nl: 'Deze Admin Account Aanmaken'
        },
        'admin.creer.admin.defaut': {
            fr: 'Créer Admin Par Défaut',
            en: 'Create Default Admin',
            es: 'Crear Administrador por Defecto',
            ar: 'إنشاء مشرف افتراضي',
            zh: '创建默认管理员',
            pt: 'Criar Administrador Padrão',
            nl: 'Standaard Admin Aanmaken'
        },
        'rechercher.par.nom.description.ou.tags': {
            fr: 'Rechercher par nom, description ou tags...',
            en: 'Search by name, description or tags...',
            es: 'Buscar por nombre, descripción o etiquetas...',
            ar: 'البحث بالاسم أو الوصف أو العلامات...',
            zh: '按姓名、描述或标签搜索...',
            pt: 'Pesquisar por nome, descrição ou tags...',
            nl: 'Zoeken op naam, beschrijving of tags...'
        },
        'gestion.des.fournisseurs': {
            fr: 'Gestion des Fournisseurs',
            en: 'Suppliers Management',
            es: 'Gestión de Proveedores',
            ar: 'إدارة الموردين',
            zh: '供应商管理',
            pt: 'Gestão de Fornecedores',
            nl: 'Leveranciers Beheer'
        },
        'gestion.des.commandes': {
            fr: 'Gestion des Commandes',
            en: 'Orders Management',
            es: 'Gestión de Pedidos',
            ar: 'إدارة الطلبات',
            zh: '订单管理',
            pt: 'Gestão de Pedidos',
            nl: 'Bestellingen Beheer'
        },
        'rapports.et.analyses': {
            fr: 'Rapports et Analyses',
            en: 'Reports and Analytics',
            es: 'Informes y Análisis',
            ar: 'التقارير والتحليلات',
            zh: '报告和分析',
            pt: 'Relatórios e Análises',
            nl: 'Rapporten en Analytics'
        },
        'ajouter': {
            fr: 'Ajouter',
            en: 'Add',
            es: 'Agregar',
            ar: 'إضافة',
            zh: '添加',
            pt: 'Adicionar',
            nl: 'Toevoegen'
        },
        'supprimer': {
            fr: 'Supprimer',
            en: 'Delete',
            es: 'Eliminar',
            ar: 'حذف',
            zh: '删除',
            pt: 'Excluir',
            nl: 'Verwijderen'
        },
        'modifier': {
            fr: 'Modifier',
            en: 'Edit',
            es: 'Editar',
            ar: 'تعديل',
            zh: '编辑',
            pt: 'Editar',
            nl: 'Bewerken'
        },
        'voir': {
            fr: 'Voir',
            en: 'View',
            es: 'Ver',
            ar: 'عرض',
            zh: '查看',
            pt: 'Ver',
            nl: 'Bekijken'
        },
        'actualiser': {
            fr: 'Actualiser',
            en: 'Refresh',
            es: 'Actualizar',
            ar: 'تحديث',
            zh: '刷新',
            pt: 'Atualizar',
            nl: 'Vernieuwen'
        },
        'annuler': {
            fr: 'Annuler',
            en: 'Cancel',
            es: 'Cancelar',
            ar: 'إلغاء',
            zh: '取消',
            pt: 'Cancelar',
            nl: 'Annuleren'
        },
        'confirmer': {
            fr: 'Confirmer',
            en: 'Confirm',
            es: 'Confirmar',
            ar: 'تأكيد',
            zh: '确认',
            pt: 'Confirmar',
            nl: 'Bevestigen'
        }
    };

    // Fonction pour générer une traduction automatique basique
    const generateAutoTranslation = (key, lang) => {
        // Traductions automatiques basiques
        const autoTranslations = {
            en: {
                'statut': 'Status',
                'utilisateurs': 'Users',
                'commandes': 'Orders',
                'produit': 'Product',
                'date': 'Date',
                'montant': 'Amount',
                'type': 'Type',
                'nom': 'Name',
                'email': 'Email',
                'message': 'Message',
                'nouveau': 'New',
                'actif': 'Active',
                'inactif': 'Inactive',
                'total': 'Total',
                'rechercher': 'Search'
            },
            es: {
                'statut': 'Estado',
                'utilisateurs': 'Usuarios',
                'commandes': 'Pedidos',
                'produit': 'Producto',
                'date': 'Fecha',
                'montant': 'Cantidad',
                'type': 'Tipo',
                'nom': 'Nombre',
                'email': 'Correo',
                'message': 'Mensaje',
                'nouveau': 'Nuevo',
                'actif': 'Activo',
                'inactif': 'Inactivo',
                'total': 'Total',
                'rechercher': 'Buscar'
            }
        };

        // Essayer une traduction automatique simple
        const keyLower = key.toLowerCase();
        if (autoTranslations[lang]) {
            for (const [frWord, translation] of Object.entries(autoTranslations[lang])) {
                if (keyLower.includes(frWord)) {
                    return translation;
                }
            }
        }

        // Fallback : garder la clé française mais la nettoyer
        return key.replace(/\./g, ' ')
            .replace(/([a-z])([A-Z])/g, '$1 $2')
            .split(' ')
            .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
            .join(' ');
    };

    // Filtrer les clés valides (ignorer les clés corrompues)
    const validKeys = missingKeysData.missingKeys.filter(key => {
        // Ignorer les clés avec des caractères spéciaux bizarres
        return !key.includes('${') &&
            !key.includes('✅') &&
            !key.includes('❌') &&
            !key.includes('💥') &&
            key.length < 100 &&
            !key.match(/^\d+\.\d+\.\d+\.\d+/) && // IPs
            key !== '\n' &&
            key.length > 1;
    });

    console.log(`🧹 Clés filtrées: ${validKeys.length} / ${missingKeysData.missingKeys.length}`);

    // Générer les traductions pour chaque langue
    const languages = ['fr', 'en', 'es', 'ar', 'zh', 'pt', 'nl'];

    languages.forEach(lang => {
        const langPath = path.join(__dirname, 'src', 'locales', `${lang}.json`);

        try {
            const content = fs.readFileSync(langPath, 'utf8');
            const data = JSON.parse(content);

            let added = 0;
            validKeys.forEach(key => {
                if (!data.translation[key]) {
                    if (manualTranslations[key] && manualTranslations[key][lang]) {
                        data.translation[key] = manualTranslations[key][lang];
                    } else {
                        data.translation[key] = generateAutoTranslation(key, lang);
                    }
                    added++;
                }
            });

            if (added > 0) {
                fs.writeFileSync(langPath, JSON.stringify(data, null, 4));
                console.log(`✅ ${lang}.json: ${added} traductions ajoutées`);
            } else {
                console.log(`⚪ ${lang}.json: Aucune traduction à ajouter`);
            }
        } catch (error) {
            console.error(`❌ Erreur pour ${lang}.json:`, error.message);
        }
    });

    console.log(`\n🎉 Génération terminée ! ${validKeys.length} clés traitées.`);
};

generateMissingAdminTranslations();

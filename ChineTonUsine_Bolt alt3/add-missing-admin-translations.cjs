const fs = require('fs');

// Nouvelles traductions pour les éléments manquants du tableau de bord admin
const additionalAdminTranslations = {
    fr: {
        // Sidebar Admin
        'tableau.de.bord': 'Tableau de bord',
        'conteneurs': 'Conteneurs',
        'rapports': 'Rapports',
        'moderation': 'Modération',
        'documents': 'Documents',
        'alertes': 'Alertes',
        'base.de.donnees': 'Base de données',
        'paramètres': 'Paramètres',

        // Messages d'accueil
        'administration': 'Administration',
        'bienvenue.administrateur.principal': 'Bienvenue, Administrateur Principal',

        // Filtres et options
        'tous.les.roles': 'Tous les rôles',
        'client': 'Client',
        'fournisseur': 'Fournisseur',
        'administrateur': 'Administrateur',
        'sourceur': 'Sourceur',

        // Statistiques
        'clients': 'Clients',
        'administrateurs': 'Administrateurs',
        'fournisseurs': 'Fournisseurs',

        // Vue d'ensemble
        'vue.d.ensemble': 'Vue d\'ensemble',

        // Recherche
        'rechercher.par.email.ou.nom': 'Rechercher par email ou nom'
    },
    en: {
        // Sidebar Admin
        'tableau.de.bord': 'Dashboard',
        'conteneurs': 'Containers',
        'rapports': 'Reports',
        'moderation': 'Moderation',
        'documents': 'Documents',
        'alertes': 'Alerts',
        'base.de.donnees': 'Database',
        'paramètres': 'Settings',

        // Messages d'accueil
        'administration': 'Administration',
        'bienvenue.administrateur.principal': 'Welcome, Principal Administrator',

        // Filtres et options  
        'tous.les.roles': 'All roles',
        'client': 'Customer',
        'fournisseur': 'Supplier',
        'administrateur': 'Administrator',
        'sourceur': 'Sourcer',

        // Statistiques
        'clients': 'Customers',
        'administrateurs': 'Administrators',
        'fournisseurs': 'Suppliers',

        // Vue d'ensemble
        'vue.d.ensemble': 'Overview',

        // Recherche
        'rechercher.par.email.ou.nom': 'Search by email or name'
    },
    es: {
        // Sidebar Admin
        'tableau.de.bord': 'Panel de Control',
        'conteneurs': 'Contenedores',
        'rapports': 'Informes',
        'moderation': 'Moderación',
        'documents': 'Documentos',
        'alertes': 'Alertas',
        'base.de.donnees': 'Base de Datos',
        'paramètres': 'Configuración',

        // Messages d'accueil
        'administration': 'Administración',
        'bienvenue.administrateur.principal': 'Bienvenido, Administrador Principal',

        // Filtres et options
        'tous.les.roles': 'Todos los roles',
        'client': 'Cliente',
        'fournisseur': 'Proveedor',
        'administrateur': 'Administrador',
        'sourceur': 'Abastecedor',

        // Statistiques
        'clients': 'Clientes',
        'administrateurs': 'Administradores',
        'fournisseurs': 'Proveedores',

        // Vue d'ensemble
        'vue.d.ensemble': 'Resumen',

        // Recherche
        'rechercher.par.email.ou.nom': 'Buscar por email o nombre'
    },
    ar: {
        // Sidebar Admin
        'tableau.de.bord': 'لوحة التحكم',
        'conteneurs': 'الحاويات',
        'rapports': 'التقارير',
        'moderation': 'الإشراف',
        'documents': 'المستندات',
        'alertes': 'التنبيهات',
        'base.de.donnees': 'قاعدة البيانات',
        'paramètres': 'الإعدادات',

        // Messages d'accueil
        'administration': 'الإدارة',
        'bienvenue.administrateur.principal': 'مرحباً، المدير الرئيسي',

        // Filtres et options
        'tous.les.roles': 'جميع الأدوار',
        'client': 'العميل',
        'fournisseur': 'المورد',
        'administrateur': 'المدير',
        'sourceur': 'الباحث',

        // Statistiques
        'clients': 'العملاء',
        'administrateurs': 'المديرون',
        'fournisseurs': 'الموردون',

        // Vue d'ensemble
        'vue.d.ensemble': 'نظرة عامة',

        // Recherche
        'rechercher.par.email.ou.nom': 'البحث بالإيميل أو الاسم'
    },
    zh: {
        // Sidebar Admin
        'tableau.de.bord': '仪表板',
        'conteneurs': '容器',
        'rapports': '报告',
        'moderation': '审核',
        'documents': '文档',
        'alertes': '警报',
        'base.de.donnees': '数据库',
        'paramètres': '设置',

        // Messages d'accueil
        'administration': '管理',
        'bienvenue.administrateur.principal': '欢迎，主要管理员',

        // Filtres et options
        'tous.les.roles': '所有角色',
        'client': '客户',
        'fournisseur': '供应商',
        'administrateur': '管理员',
        'sourceur': '采购员',

        // Statistiques
        'clients': '客户',
        'administrateurs': '管理员',
        'fournisseurs': '供应商',

        // Vue d'ensemble
        'vue.d.ensemble': '概览',

        // Recherche
        'rechercher.par.email.ou.nom': '按邮箱或姓名搜索'
    },
    pt: {
        // Sidebar Admin
        'tableau.de.bord': 'Painel de Controle',
        'conteneurs': 'Contêineres',
        'rapports': 'Relatórios',
        'moderation': 'Moderação',
        'documents': 'Documentos',
        'alertes': 'Alertas',
        'base.de.donnees': 'Base de Dados',
        'paramètres': 'Configurações',

        // Messages d'accueil
        'administration': 'Administração',
        'bienvenue.administrateur.principal': 'Bem-vindo, Administrador Principal',

        // Filtres et options
        'tous.les.roles': 'Todas as funções',
        'client': 'Cliente',
        'fournisseur': 'Fornecedor',
        'administrateur': 'Administrador',
        'sourceur': 'Comprador',

        // Statistiques
        'clients': 'Clientes',
        'administrateurs': 'Administradores',
        'fournisseurs': 'Fornecedores',

        // Vue d'ensemble
        'vue.d.ensemble': 'Visão Geral',

        // Recherche
        'rechercher.par.email.ou.nom': 'Pesquisar por email ou nome'
    },
    nl: {
        // Sidebar Admin
        'tableau.de.bord': 'Dashboard',
        'conteneurs': 'Containers',
        'rapports': 'Rapporten',
        'moderation': 'Moderatie',
        'documents': 'Documenten',
        'alertes': 'Waarschuwingen',
        'base.de.donnees': 'Database',
        'paramètres': 'Instellingen',

        // Messages d'accueil
        'administration': 'Administratie',
        'bienvenue.administrateur.principal': 'Welkom, Hoofd Administrator',

        // Filtres et options
        'tous.les.roles': 'Alle rollen',
        'client': 'Klant',
        'fournisseur': 'Leverancier',
        'administrateur': 'Administrator',
        'sourceur': 'Inkoper',

        // Statistiques
        'clients': 'Klanten',
        'administrateurs': 'Administrators',
        'fournisseurs': 'Leveranciers',

        // Vue d'ensemble
        'vue.d.ensemble': 'Overzicht',

        // Recherche
        'rechercher.par.email.ou.nom': 'Zoeken op email of naam'
    }
};

const languages = ['fr', 'en', 'es', 'ar', 'zh', 'pt', 'nl'];

console.log('🚀 Ajout des traductions manquantes pour le tableau de bord admin...');

languages.forEach(lang => {
    const filePath = `C:/Users/Mon PC/Desktop/ChineTonUsine_Bolt alt3/src/locales/${lang}.json`;

    try {
        // Lire le fichier existant
        const content = JSON.parse(fs.readFileSync(filePath, 'utf8'));

        // Ajouter les nouvelles traductions
        Object.assign(content.translation, additionalAdminTranslations[lang]);

        // Écrire le fichier mis à jour
        fs.writeFileSync(filePath, JSON.stringify(content, null, 4), 'utf8');

        console.log(`✅ ${lang}.json mis à jour avec ${Object.keys(additionalAdminTranslations[lang]).length} nouvelles traductions`);

    } catch (error) {
        console.error(`❌ Erreur avec ${lang}.json:`, error.message);
    }
});

console.log('🎉 Traductions manquantes ajoutées avec succès !');

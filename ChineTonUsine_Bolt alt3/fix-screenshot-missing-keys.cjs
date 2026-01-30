const fs = require('fs');
const path = require('path');

// Clés manquantes identifiées dans les captures d'écran
const missingKeys = {
    // Page des produits fournisseur
    'supplier.products.title': {
        fr: 'Gestion des Produits',
        en: 'Product Management',
        es: 'Gestión de Productos',
        zh: '产品管理',
        ar: 'إدارة المنتجات',
        pt: 'Gestão de Produtos',
        nl: 'Productbeheer'
    },
    'supplier.products.manage': {
        fr: 'Gérez vos produits et votre inventaire',
        en: 'Manage your products and inventory',
        es: 'Gestione sus productos e inventario',
        zh: '管理您的产品和库存',
        ar: 'إدارة منتجاتك ومخزونك',
        pt: 'Gerencie seus produtos e estoque',
        nl: 'Beheer uw producten en voorraad'
    },
    'supplier.products.search': {
        fr: 'Rechercher un produit...',
        en: 'Search for a product...',
        es: 'Buscar un producto...',
        zh: '搜索产品...',
        ar: 'البحث عن منتج...',
        pt: 'Pesquisar um produto...',
        nl: 'Zoek naar een product...'
    },
    'supplier.products.add': {
        fr: 'Ajouter un produit',
        en: 'Add Product',
        es: 'Agregar Producto',
        zh: '添加产品',
        ar: 'إضافة منتج',
        pt: 'Adicionar Produto',
        nl: 'Product Toevoegen'
    },
    'supplier.products.resetDefault': {
        fr: 'Réinitialiser les valeurs par défaut',
        en: 'Reset to Default',
        es: 'Restablecer por Defecto',
        zh: '重置为默认值',
        ar: 'إعادة تعيين إلى الافتراضي',
        pt: 'Redefinir para Padrão',
        nl: 'Reset naar Standaard'
    },
    'total.produits': {
        fr: 'Total Produits',
        en: 'Total Products',
        es: 'Total Productos',
        zh: '总产品数',
        ar: 'إجمالي المنتجات',
        pt: 'Total de Produtos',
        nl: 'Totaal Producten'
    },
    'vues.ce.mois': {
        fr: 'Vues ce mois',
        en: 'Views this month',
        es: 'Vistas este mes',
        zh: '本月浏览量',
        ar: 'المشاهدات هذا الشهر',
        pt: 'Visualizações este mês',
        nl: 'Weergaven deze maand'
    },
    'note.moyenne': {
        fr: 'Note moyenne',
        en: 'Average Rating',
        es: 'Calificación Promedio',
        zh: '平均评分',
        ar: 'متوسط التقييم',
        pt: 'Avaliação Média',
        nl: 'Gemiddelde Beoordeling'
    },
    'en.stock': {
        fr: 'En stock',
        en: 'In Stock',
        es: 'En Stock',
        zh: '有库存',
        ar: 'متوفر',
        pt: 'Em Estoque',
        nl: 'Op Voorraad'
    },
    'search.filter.allCategories': {
        fr: 'Toutes les catégories',
        en: 'All Categories',
        es: 'Todas las Categorías',
        zh: '所有分类',
        ar: 'جميع الفئات',
        pt: 'Todas as Categorias',
        nl: 'Alle Categorieën'
    },

    // Dashboard fournisseur
    'supplier.dashboard.title': {
        fr: 'Tableau de Bord Fournisseur',
        en: 'Supplier Dashboard',
        es: 'Panel del Proveedor',
        zh: '供应商仪表板',
        ar: 'لوحة تحكم المورد',
        pt: 'Painel do Fornecedor',
        nl: 'Leverancier Dashboard'
    },
    'supplier.dashboard.overview': {
        fr: 'Vue d\'ensemble de votre activité',
        en: 'Overview of your business activity',
        es: 'Resumen de su actividad empresarial',
        zh: '您的业务活动概览',
        ar: 'نظرة عامة على نشاطك التجاري',
        pt: 'Visão geral da sua atividade comercial',
        nl: 'Overzicht van uw bedrijfsactiviteit'
    },
    'supplier.dashboard.totalProducts': {
        fr: 'Total Produits',
        en: 'Total Products',
        es: 'Total Productos',
        zh: '总产品数',
        ar: 'إجمالي المنتجات',
        pt: 'Total de Produtos',
        nl: 'Totaal Producten'
    },
    'supplier.dashboard.monthlyRevenue': {
        fr: 'Chiffre d\'affaires mensuel',
        en: 'Monthly Revenue',
        es: 'Ingresos Mensuales',
        zh: '月收入',
        ar: 'الإيرادات الشهرية',
        pt: 'Receita Mensal',
        nl: 'Maandelijkse Omzet'
    },
    'supplier.dashboard.customerSatisfaction': {
        fr: 'Satisfaction client',
        en: 'Customer Satisfaction',
        es: 'Satisfacción del Cliente',
        zh: '客户满意度',
        ar: 'رضا العملاء',
        pt: 'Satisfação do Cliente',
        nl: 'Klanttevredenheid'
    },
    'supplier.dashboard.viewAllProducts': {
        fr: 'Voir tous les produits',
        en: 'View All Products',
        es: 'Ver Todos los Productos',
        zh: '查看所有产品',
        ar: 'عرض جميع المنتجات',
        pt: 'Ver Todos os Produtos',
        nl: 'Alle Producten Bekijken'
    },
    'supplier.dashboard.viewAnalytics': {
        fr: 'Voir les analyses',
        en: 'View Analytics',
        es: 'Ver Análisis',
        zh: '查看分析',
        ar: 'عرض التحليلات',
        pt: 'Ver Análises',
        nl: 'Analyses Bekijken'
    },
    'supplier.dashboard.viewReviews': {
        fr: 'Voir les avis',
        en: 'View Reviews',
        es: 'Ver Reseñas',
        zh: '查看评价',
        ar: 'عرض التقييمات',
        pt: 'Ver Avaliações',
        nl: 'Beoordelingen Bekijken'
    },
    'supplier.dashboard.importantAlerts': {
        fr: 'Alertes importantes',
        en: 'Important Alerts',
        es: 'Alertas Importantes',
        zh: '重要警报',
        ar: 'تنبيهات مهمة',
        pt: 'Alertas Importantes',
        nl: 'Belangrijke Waarschuwingen'
    },
    'supplier.dashboard.addProduct': {
        fr: 'Ajouter un produit',
        en: 'Add Product',
        es: 'Agregar Producto',
        zh: '添加产品',
        ar: 'إضافة منتج',
        pt: 'Adicionar Produto',
        nl: 'Product Toevoegen'
    },
    'supplier.dashboard.addProductDesc': {
        fr: 'Ajoutez de nouveaux produits à votre catalogue',
        en: 'Add new products to your catalog',
        es: 'Agregue nuevos productos a su catálogo',
        zh: '向您的目录添加新产品',
        ar: 'أضف منتجات جديدة إلى كتالوجك',
        pt: 'Adicione novos produtos ao seu catálogo',
        nl: 'Voeg nieuwe producten toe aan uw catalogus'
    },
    'supplier.dashboard.messages': {
        fr: 'Messages',
        en: 'Messages',
        es: 'Mensajes',
        zh: '消息',
        ar: 'الرسائل',
        pt: 'Mensagens',
        nl: 'Berichten'
    },
    'supplier.dashboard.threeNewMessages': {
        fr: '3 nouveaux messages',
        en: '3 new messages',
        es: '3 mensajes nuevos',
        zh: '3条新消息',
        ar: '3 رسائل جديدة',
        pt: '3 novas mensagens',
        nl: '3 nieuwe berichten'
    },
    'supplier.dashboard.documents': {
        fr: 'Documents',
        en: 'Documents',
        es: 'Documentos',
        zh: '文档',
        ar: 'المستندات',
        pt: 'Documentos',
        nl: 'Documenten'
    },
    'supplier.dashboard.manageDocuments': {
        fr: 'Gérez vos documents et certificats',
        en: 'Manage your documents and certificates',
        es: 'Gestione sus documentos y certificados',
        zh: '管理您的文件和证书',
        ar: 'إدارة وثائقك وشهاداتك',
        pt: 'Gerencie seus documentos e certificados',
        nl: 'Beheer uw documenten en certificaten'
    },
    'supplier.dashboard.salesPerformance': {
        fr: 'Performance des ventes',
        en: 'Sales Performance',
        es: 'Rendimiento de Ventas',
        zh: '销售业绩',
        ar: 'أداء المبيعات',
        pt: 'Desempenho de Vendas',
        nl: 'Verkoopprestaties'
    },
    'supplier.dashboard.revenue': {
        fr: 'Chiffre d\'affaires',
        en: 'Revenue',
        es: 'Ingresos',
        zh: '收入',
        ar: 'الإيرادات',
        pt: 'Receita',
        nl: 'Omzet'
    },
    'supplier.dashboard.last30Days': {
        fr: 'Derniers 30 jours',
        en: 'Last 30 days',
        es: 'Últimos 30 días',
        zh: '过去30天',
        ar: 'آخر 30 يوماً',
        pt: 'Últimos 30 dias',
        nl: 'Laatste 30 dagen'
    },
    'supplier.dashboard.month': {
        fr: 'Mois',
        en: 'Month',
        es: 'Mes',
        zh: '月',
        ar: 'شهر',
        pt: 'Mês',
        nl: 'Maand'
    },
    'supplier.dashboard.year': {
        fr: 'Année',
        en: 'Year',
        es: 'Año',
        zh: '年',
        ar: 'سنة',
        pt: 'Ano',
        nl: 'Jaar'
    }
};

// Fonction pour ajouter les clés manquantes à un fichier de langue
const addMissingKeysToLanguage = (lang) => {
    const filePath = path.join(__dirname, 'src', 'locales', `${lang}.json`);

    try {
        const content = fs.readFileSync(filePath, 'utf8');
        const translations = JSON.parse(content);

        let updated = false;

        // Ajouter les clés manquantes
        Object.entries(missingKeys).forEach(([key, values]) => {
            if (!translations.translation[key] && values[lang]) {
                translations.translation[key] = values[lang];
                updated = true;
                console.log(`✅ Ajouté "${key}": "${values[lang]}" en ${lang.toUpperCase()}`);
            }
        });

        if (updated) {
            // Réécrire le fichier avec les nouvelles clés
            fs.writeFileSync(filePath, JSON.stringify(translations, null, 2), 'utf8');
            console.log(`📝 Fichier ${lang}.json mis à jour`);
        } else {
            console.log(`ℹ️  Aucune mise à jour nécessaire pour ${lang}.json`);
        }

    } catch (error) {
        console.error(`❌ Erreur lors de la mise à jour de ${lang}.json:`, error.message);
    }
};

console.log('🔧 Ajout des clés manquantes vues dans les captures d\'écran...\n');

// Mettre à jour tous les fichiers de langue
const languages = ['fr', 'en', 'es', 'zh', 'ar', 'pt', 'nl'];
languages.forEach(lang => {
    console.log(`\n📁 Traitement de ${lang}.json:`);
    addMissingKeysToLanguage(lang);
});

console.log('\n✨ Mise à jour des traductions terminée!');

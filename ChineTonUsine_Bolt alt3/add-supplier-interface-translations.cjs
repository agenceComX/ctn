const fs = require('fs');
const path = require('path');

// Nouvelles clés de traduction pour sidebar et dashboard supplier
const supplierInterfaceTranslationKeys = {
    // Sidebar supplier
    'supplier.sidebar.title': 'Espace Fournisseur',
    'supplier.sidebar.dashboard': 'Tableau de bord',
    'supplier.sidebar.products': 'Produits',
    'supplier.sidebar.customers': 'Clients',
    'supplier.sidebar.messages': 'Messages',
    'supplier.sidebar.documents': 'Documents',
    'supplier.sidebar.reviews': 'Avis',
    'supplier.sidebar.analytics': 'Analyses',
    'supplier.sidebar.settings': 'Paramètres',

    // Dashboard supplier
    'supplier.dashboard.title': 'Tableau de bord fournisseur',
    'supplier.dashboard.overview': 'Vue d\'ensemble de votre activité',
    'supplier.dashboard.totalProducts': 'Produits totaux',
    'supplier.dashboard.viewAllProducts': 'Voir tous les produits',
    'supplier.dashboard.monthlyRevenue': 'Chiffre d\'affaires mensuel',
    'supplier.dashboard.viewAnalytics': 'Voir les analyses',
    'supplier.dashboard.customerSatisfaction': 'Satisfaction client',
    'supplier.dashboard.viewReviews': 'Voir les avis',
    'supplier.dashboard.importantAlerts': 'Alertes importantes',
    'supplier.dashboard.addProduct': 'Ajouter un produit',
    'supplier.dashboard.addProductDesc': 'Ajouter un nouveau produit à votre catalogue',
    'supplier.dashboard.messages': 'Messages',
    'supplier.dashboard.threeNewMessages': '3 nouveaux messages',
    'supplier.dashboard.documents': 'Documents',
    'supplier.dashboard.manageDocuments': 'Gérer vos documents',
    'supplier.dashboard.salesPerformance': 'Performance des ventes',
    'supplier.dashboard.revenue': 'Chiffre d\'affaires',
    'supplier.dashboard.last30Days': '30 derniers jours',
    'supplier.dashboard.month': 'Mois',
    'supplier.dashboard.year': 'Année',

    // Autres clés communes
    'version': 'v1.0',
    'supplier.dashboard.customers': 'Clients',
    'supplier.dashboard.views': 'Vues',
    'supplier.dashboard.orders': 'Commandes',
    'supplier.dashboard.rating': 'Note',
    'supplier.dashboard.inStock': 'En stock',
    'supplier.dashboard.outOfStock': 'Rupture de stock',
    'supplier.dashboard.lowStock': 'Stock faible'
};

function addSupplierInterfaceTranslationsToAllLanguages() {
    const languages = ['fr', 'en', 'es', 'zh', 'ar', 'pt', 'nl'];
    const localeDir = path.join(__dirname, 'src', 'locales');

    // Traductions pour chaque langue
    const translations = {
        fr: supplierInterfaceTranslationKeys,
        en: {
            'supplier.sidebar.title': 'Supplier Space',
            'supplier.sidebar.dashboard': 'Dashboard',
            'supplier.sidebar.products': 'Products',
            'supplier.sidebar.customers': 'Customers',
            'supplier.sidebar.messages': 'Messages',
            'supplier.sidebar.documents': 'Documents',
            'supplier.sidebar.reviews': 'Reviews',
            'supplier.sidebar.analytics': 'Analytics',
            'supplier.sidebar.settings': 'Settings',
            'supplier.dashboard.title': 'Supplier Dashboard',
            'supplier.dashboard.overview': 'Overview of your activity',
            'supplier.dashboard.totalProducts': 'Total Products',
            'supplier.dashboard.viewAllProducts': 'View all products',
            'supplier.dashboard.monthlyRevenue': 'Monthly Revenue',
            'supplier.dashboard.viewAnalytics': 'View analytics',
            'supplier.dashboard.customerSatisfaction': 'Customer Satisfaction',
            'supplier.dashboard.viewReviews': 'View reviews',
            'supplier.dashboard.importantAlerts': 'Important Alerts',
            'supplier.dashboard.addProduct': 'Add Product',
            'supplier.dashboard.addProductDesc': 'Add a new product to your catalog',
            'supplier.dashboard.messages': 'Messages',
            'supplier.dashboard.threeNewMessages': '3 new messages',
            'supplier.dashboard.documents': 'Documents',
            'supplier.dashboard.manageDocuments': 'Manage your documents',
            'supplier.dashboard.salesPerformance': 'Sales Performance',
            'supplier.dashboard.revenue': 'Revenue',
            'supplier.dashboard.last30Days': 'Last 30 days',
            'supplier.dashboard.month': 'Month',
            'supplier.dashboard.year': 'Year',
            'version': 'v1.0',
            'supplier.dashboard.customers': 'Customers',
            'supplier.dashboard.views': 'Views',
            'supplier.dashboard.orders': 'Orders',
            'supplier.dashboard.rating': 'Rating',
            'supplier.dashboard.inStock': 'In Stock',
            'supplier.dashboard.outOfStock': 'Out of Stock',
            'supplier.dashboard.lowStock': 'Low Stock'
        },
        es: {
            'supplier.sidebar.title': 'Espacio Proveedor',
            'supplier.sidebar.dashboard': 'Panel',
            'supplier.sidebar.products': 'Productos',
            'supplier.sidebar.customers': 'Clientes',
            'supplier.sidebar.messages': 'Mensajes',
            'supplier.sidebar.documents': 'Documentos',
            'supplier.sidebar.reviews': 'Reseñas',
            'supplier.sidebar.analytics': 'Análisis',
            'supplier.sidebar.settings': 'Configuración',
            'supplier.dashboard.title': 'Panel de Proveedor',
            'supplier.dashboard.overview': 'Resumen de su actividad',
            'supplier.dashboard.totalProducts': 'Productos Totales',
            'supplier.dashboard.viewAllProducts': 'Ver todos los productos',
            'supplier.dashboard.monthlyRevenue': 'Ingresos Mensuales',
            'supplier.dashboard.viewAnalytics': 'Ver análisis',
            'supplier.dashboard.customerSatisfaction': 'Satisfacción del Cliente',
            'supplier.dashboard.viewReviews': 'Ver reseñas',
            'supplier.dashboard.importantAlerts': 'Alertas Importantes',
            'supplier.dashboard.addProduct': 'Agregar Producto',
            'supplier.dashboard.addProductDesc': 'Agregar un nuevo producto a su catálogo',
            'supplier.dashboard.messages': 'Mensajes',
            'supplier.dashboard.threeNewMessages': '3 mensajes nuevos',
            'supplier.dashboard.documents': 'Documentos',
            'supplier.dashboard.manageDocuments': 'Gestionar sus documentos',
            'supplier.dashboard.salesPerformance': 'Rendimiento de Ventas',
            'supplier.dashboard.revenue': 'Ingresos',
            'supplier.dashboard.last30Days': 'Últimos 30 días',
            'supplier.dashboard.month': 'Mes',
            'supplier.dashboard.year': 'Año',
            'version': 'v1.0',
            'supplier.dashboard.customers': 'Clientes',
            'supplier.dashboard.views': 'Vistas',
            'supplier.dashboard.orders': 'Pedidos',
            'supplier.dashboard.rating': 'Calificación',
            'supplier.dashboard.inStock': 'En Stock',
            'supplier.dashboard.outOfStock': 'Agotado',
            'supplier.dashboard.lowStock': 'Stock Bajo'
        },
        zh: {
            'supplier.sidebar.title': '供应商空间',
            'supplier.sidebar.dashboard': '仪表板',
            'supplier.sidebar.products': '产品',
            'supplier.sidebar.customers': '客户',
            'supplier.sidebar.messages': '消息',
            'supplier.sidebar.documents': '文档',
            'supplier.sidebar.reviews': '评价',
            'supplier.sidebar.analytics': '分析',
            'supplier.sidebar.settings': '设置',
            'supplier.dashboard.title': '供应商仪表板',
            'supplier.dashboard.overview': '您的活动概览',
            'supplier.dashboard.totalProducts': '总产品数',
            'supplier.dashboard.viewAllProducts': '查看所有产品',
            'supplier.dashboard.monthlyRevenue': '月收入',
            'supplier.dashboard.viewAnalytics': '查看分析',
            'supplier.dashboard.customerSatisfaction': '客户满意度',
            'supplier.dashboard.viewReviews': '查看评价',
            'supplier.dashboard.importantAlerts': '重要警报',
            'supplier.dashboard.addProduct': '添加产品',
            'supplier.dashboard.addProductDesc': '将新产品添加到您的目录',
            'supplier.dashboard.messages': '消息',
            'supplier.dashboard.threeNewMessages': '3条新消息',
            'supplier.dashboard.documents': '文档',
            'supplier.dashboard.manageDocuments': '管理您的文档',
            'supplier.dashboard.salesPerformance': '销售业绩',
            'supplier.dashboard.revenue': '收入',
            'supplier.dashboard.last30Days': '过去30天',
            'supplier.dashboard.month': '月',
            'supplier.dashboard.year': '年',
            'version': 'v1.0',
            'supplier.dashboard.customers': '客户',
            'supplier.dashboard.views': '查看',
            'supplier.dashboard.orders': '订单',
            'supplier.dashboard.rating': '评分',
            'supplier.dashboard.inStock': '有库存',
            'supplier.dashboard.outOfStock': '缺货',
            'supplier.dashboard.lowStock': '库存不足'
        },
        ar: {
            'supplier.sidebar.title': 'مساحة المورد',
            'supplier.sidebar.dashboard': 'لوحة التحكم',
            'supplier.sidebar.products': 'المنتجات',
            'supplier.sidebar.customers': 'العملاء',
            'supplier.sidebar.messages': 'الرسائل',
            'supplier.sidebar.documents': 'المستندات',
            'supplier.sidebar.reviews': 'التقييمات',
            'supplier.sidebar.analytics': 'التحليلات',
            'supplier.sidebar.settings': 'الإعدادات',
            'supplier.dashboard.title': 'لوحة تحكم المورد',
            'supplier.dashboard.overview': 'نظرة عامة على نشاطك',
            'supplier.dashboard.totalProducts': 'إجمالي المنتجات',
            'supplier.dashboard.viewAllProducts': 'عرض جميع المنتجات',
            'supplier.dashboard.monthlyRevenue': 'الإيرادات الشهرية',
            'supplier.dashboard.viewAnalytics': 'عرض التحليلات',
            'supplier.dashboard.customerSatisfaction': 'رضا العملاء',
            'supplier.dashboard.viewReviews': 'عرض التقييمات',
            'supplier.dashboard.importantAlerts': 'تنبيهات مهمة',
            'supplier.dashboard.addProduct': 'إضافة منتج',
            'supplier.dashboard.addProductDesc': 'إضافة منتج جديد إلى كتالوجك',
            'supplier.dashboard.messages': 'الرسائل',
            'supplier.dashboard.threeNewMessages': '3 رسائل جديدة',
            'supplier.dashboard.documents': 'المستندات',
            'supplier.dashboard.manageDocuments': 'إدارة مستنداتك',
            'supplier.dashboard.salesPerformance': 'أداء المبيعات',
            'supplier.dashboard.revenue': 'الإيرادات',
            'supplier.dashboard.last30Days': 'آخر 30 يوماً',
            'supplier.dashboard.month': 'شهر',
            'supplier.dashboard.year': 'سنة',
            'version': 'v1.0',
            'supplier.dashboard.customers': 'العملاء',
            'supplier.dashboard.views': 'المشاهدات',
            'supplier.dashboard.orders': 'الطلبات',
            'supplier.dashboard.rating': 'التقييم',
            'supplier.dashboard.inStock': 'متوفر',
            'supplier.dashboard.outOfStock': 'نفد المخزون',
            'supplier.dashboard.lowStock': 'مخزون منخفض'
        },
        pt: {
            'supplier.sidebar.title': 'Espaço Fornecedor',
            'supplier.sidebar.dashboard': 'Painel',
            'supplier.sidebar.products': 'Produtos',
            'supplier.sidebar.customers': 'Clientes',
            'supplier.sidebar.messages': 'Mensagens',
            'supplier.sidebar.documents': 'Documentos',
            'supplier.sidebar.reviews': 'Avaliações',
            'supplier.sidebar.analytics': 'Análises',
            'supplier.sidebar.settings': 'Configurações',
            'supplier.dashboard.title': 'Painel do Fornecedor',
            'supplier.dashboard.overview': 'Visão geral da sua atividade',
            'supplier.dashboard.totalProducts': 'Total de Produtos',
            'supplier.dashboard.viewAllProducts': 'Ver todos os produtos',
            'supplier.dashboard.monthlyRevenue': 'Receita Mensal',
            'supplier.dashboard.viewAnalytics': 'Ver análises',
            'supplier.dashboard.customerSatisfaction': 'Satisfação do Cliente',
            'supplier.dashboard.viewReviews': 'Ver avaliações',
            'supplier.dashboard.importantAlerts': 'Alertas Importantes',
            'supplier.dashboard.addProduct': 'Adicionar Produto',
            'supplier.dashboard.addProductDesc': 'Adicionar um novo produto ao seu catálogo',
            'supplier.dashboard.messages': 'Mensagens',
            'supplier.dashboard.threeNewMessages': '3 novas mensagens',
            'supplier.dashboard.documents': 'Documentos',
            'supplier.dashboard.manageDocuments': 'Gerir os seus documentos',
            'supplier.dashboard.salesPerformance': 'Desempenho de Vendas',
            'supplier.dashboard.revenue': 'Receita',
            'supplier.dashboard.last30Days': 'Últimos 30 dias',
            'supplier.dashboard.month': 'Mês',
            'supplier.dashboard.year': 'Ano',
            'version': 'v1.0',
            'supplier.dashboard.customers': 'Clientes',
            'supplier.dashboard.views': 'Visualizações',
            'supplier.dashboard.orders': 'Pedidos',
            'supplier.dashboard.rating': 'Avaliação',
            'supplier.dashboard.inStock': 'Em Estoque',
            'supplier.dashboard.outOfStock': 'Fora de Estoque',
            'supplier.dashboard.lowStock': 'Estoque Baixo'
        },
        nl: {
            'supplier.sidebar.title': 'Leverancier Ruimte',
            'supplier.sidebar.dashboard': 'Dashboard',
            'supplier.sidebar.products': 'Producten',
            'supplier.sidebar.customers': 'Klanten',
            'supplier.sidebar.messages': 'Berichten',
            'supplier.sidebar.documents': 'Documenten',
            'supplier.sidebar.reviews': 'Beoordelingen',
            'supplier.sidebar.analytics': 'Analytics',
            'supplier.sidebar.settings': 'Instellingen',
            'supplier.dashboard.title': 'Leverancier Dashboard',
            'supplier.dashboard.overview': 'Overzicht van uw activiteit',
            'supplier.dashboard.totalProducts': 'Totaal Producten',
            'supplier.dashboard.viewAllProducts': 'Alle producten bekijken',
            'supplier.dashboard.monthlyRevenue': 'Maandelijkse Omzet',
            'supplier.dashboard.viewAnalytics': 'Analytics bekijken',
            'supplier.dashboard.customerSatisfaction': 'Klanttevredenheid',
            'supplier.dashboard.viewReviews': 'Beoordelingen bekijken',
            'supplier.dashboard.importantAlerts': 'Belangrijke Waarschuwingen',
            'supplier.dashboard.addProduct': 'Product Toevoegen',
            'supplier.dashboard.addProductDesc': 'Een nieuw product toevoegen aan uw catalogus',
            'supplier.dashboard.messages': 'Berichten',
            'supplier.dashboard.threeNewMessages': '3 nieuwe berichten',
            'supplier.dashboard.documents': 'Documenten',
            'supplier.dashboard.manageDocuments': 'Uw documenten beheren',
            'supplier.dashboard.salesPerformance': 'Verkoopprestaties',
            'supplier.dashboard.revenue': 'Omzet',
            'supplier.dashboard.last30Days': 'Laatste 30 dagen',
            'supplier.dashboard.month': 'Maand',
            'supplier.dashboard.year': 'Jaar',
            'version': 'v1.0',
            'supplier.dashboard.customers': 'Klanten',
            'supplier.dashboard.views': 'Weergaven',
            'supplier.dashboard.orders': 'Bestellingen',
            'supplier.dashboard.rating': 'Beoordeling',
            'supplier.dashboard.inStock': 'Op Voorraad',
            'supplier.dashboard.outOfStock': 'Uitverkocht',
            'supplier.dashboard.lowStock': 'Lage Voorraad'
        }
    };

    let totalAdded = 0;

    for (const lang of languages) {
        const filePath = path.join(localeDir, `${lang}.json`);

        try {
            // Lire le fichier existant
            let content = {};
            if (fs.existsSync(filePath)) {
                const rawContent = fs.readFileSync(filePath, 'utf8');
                content = JSON.parse(rawContent);
            }

            // Créer la structure translation si elle n'existe pas
            if (!content.translation) {
                content.translation = {};
            }

            let addedCount = 0;
            const langTranslations = translations[lang] || translations.fr; // Fallback to French

            // Ajouter les nouvelles traductions supplier interface
            for (const [key, value] of Object.entries(langTranslations)) {
                if (!content.translation[key]) {
                    content.translation[key] = value;
                    addedCount++;
                }
            }

            // Sauvegarder le fichier
            fs.writeFileSync(filePath, JSON.stringify(content, null, 2), 'utf8');

            console.log(`✅ ${lang}.json: ${addedCount} nouvelles clés supplier interface ajoutées`);
            totalAdded += addedCount;

        } catch (error) {
            console.error(`❌ Erreur avec ${lang}.json:`, error.message);
        }
    }

    console.log(`\n🎉 Total: ${totalAdded} nouvelles traductions supplier interface ajoutées dans ${languages.length} langues`);
}

// Exécuter la fonction
addSupplierInterfaceTranslationsToAllLanguages();

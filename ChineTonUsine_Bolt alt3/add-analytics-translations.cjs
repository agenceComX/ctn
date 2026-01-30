const fs = require('fs');
const path = require('path');

// Nouvelles clés de traduction pour la section Analytics
const analyticsTranslationKeys = {
    // Navigation et titres
    'supplier.analytics.title': 'Analyses',
    'supplier.analytics.subtitle': 'Analysez vos performances de vente',
    'supplier.analytics.back': 'Retour au tableau de bord',
    'supplier.analytics.refresh': 'Actualiser',
    'supplier.analytics.export': 'Exporter',

    // Périodes de temps
    'supplier.analytics.period.1month': '1 mois',
    'supplier.analytics.period.3months': '3 mois',
    'supplier.analytics.period.6months': '6 mois',
    'supplier.analytics.period.1year': '1 an',

    // Métriques principales
    'supplier.analytics.revenue': 'Chiffre d\'affaires',
    'supplier.analytics.orders': 'Commandes',
    'supplier.analytics.customers': 'Clients',
    'supplier.analytics.productViews': 'Vues produits',

    // Comparaisons temporelles
    'supplier.analytics.vsLastMonth': 'vs mois dernier',
    'supplier.analytics.vsLastPeriod': 'vs période précédente',

    // Graphiques et sections
    'supplier.analytics.salesEvolution': 'Évolution des ventes',
    'supplier.analytics.topProducts': 'Produits les plus vendus',
    'supplier.analytics.customerAnalytics': 'Analyse des clients',
    'supplier.analytics.performanceMetrics': 'Métriques de performance',

    // Statuts et tendances
    'supplier.analytics.trend.up': 'En hausse',
    'supplier.analytics.trend.down': 'En baisse',
    'supplier.analytics.trend.stable': 'Stable',

    // Unités et formats
    'supplier.analytics.currency': '€',
    'supplier.analytics.percentage': '%',
    'supplier.analytics.views': 'vues',
    'supplier.analytics.orders.unit': 'commandes',
    'supplier.analytics.customers.unit': 'clients'
};

function addAnalyticsTranslationsToAllLanguages() {
    const languages = ['fr', 'en', 'es', 'zh', 'ar', 'pt', 'nl'];
    const localeDir = path.join(__dirname, 'src', 'locales');

    // Traductions pour chaque langue
    const translations = {
        fr: analyticsTranslationKeys,
        en: {
            'supplier.analytics.title': 'Analytics',
            'supplier.analytics.subtitle': 'Analyze your sales performance',
            'supplier.analytics.back': 'Back to dashboard',
            'supplier.analytics.refresh': 'Refresh',
            'supplier.analytics.export': 'Export',
            'supplier.analytics.period.1month': '1 month',
            'supplier.analytics.period.3months': '3 months',
            'supplier.analytics.period.6months': '6 months',
            'supplier.analytics.period.1year': '1 year',
            'supplier.analytics.revenue': 'Revenue',
            'supplier.analytics.orders': 'Orders',
            'supplier.analytics.customers': 'Customers',
            'supplier.analytics.productViews': 'Product Views',
            'supplier.analytics.vsLastMonth': 'vs last month',
            'supplier.analytics.vsLastPeriod': 'vs previous period',
            'supplier.analytics.salesEvolution': 'Sales Evolution',
            'supplier.analytics.topProducts': 'Top Products',
            'supplier.analytics.customerAnalytics': 'Customer Analytics',
            'supplier.analytics.performanceMetrics': 'Performance Metrics',
            'supplier.analytics.trend.up': 'Rising',
            'supplier.analytics.trend.down': 'Declining',
            'supplier.analytics.trend.stable': 'Stable',
            'supplier.analytics.currency': '€',
            'supplier.analytics.percentage': '%',
            'supplier.analytics.views': 'views',
            'supplier.analytics.orders.unit': 'orders',
            'supplier.analytics.customers.unit': 'customers'
        },
        es: {
            'supplier.analytics.title': 'Análisis',
            'supplier.analytics.subtitle': 'Analiza tu rendimiento de ventas',
            'supplier.analytics.back': 'Volver al panel',
            'supplier.analytics.refresh': 'Actualizar',
            'supplier.analytics.export': 'Exportar',
            'supplier.analytics.period.1month': '1 mes',
            'supplier.analytics.period.3months': '3 meses',
            'supplier.analytics.period.6months': '6 meses',
            'supplier.analytics.period.1year': '1 año',
            'supplier.analytics.revenue': 'Ingresos',
            'supplier.analytics.orders': 'Pedidos',
            'supplier.analytics.customers': 'Clientes',
            'supplier.analytics.productViews': 'Vistas de producto',
            'supplier.analytics.vsLastMonth': 'vs mes pasado',
            'supplier.analytics.vsLastPeriod': 'vs período anterior',
            'supplier.analytics.salesEvolution': 'Evolución de ventas',
            'supplier.analytics.topProducts': 'Productos más vendidos',
            'supplier.analytics.customerAnalytics': 'Análisis de clientes',
            'supplier.analytics.performanceMetrics': 'Métricas de rendimiento',
            'supplier.analytics.trend.up': 'Subiendo',
            'supplier.analytics.trend.down': 'Bajando',
            'supplier.analytics.trend.stable': 'Estable',
            'supplier.analytics.currency': '€',
            'supplier.analytics.percentage': '%',
            'supplier.analytics.views': 'vistas',
            'supplier.analytics.orders.unit': 'pedidos',
            'supplier.analytics.customers.unit': 'clientes'
        },
        zh: {
            'supplier.analytics.title': '分析',
            'supplier.analytics.subtitle': '分析您的销售表现',
            'supplier.analytics.back': '返回仪表板',
            'supplier.analytics.refresh': '刷新',
            'supplier.analytics.export': '导出',
            'supplier.analytics.period.1month': '1个月',
            'supplier.analytics.period.3months': '3个月',
            'supplier.analytics.period.6months': '6个月',
            'supplier.analytics.period.1year': '1年',
            'supplier.analytics.revenue': '收入',
            'supplier.analytics.orders': '订单',
            'supplier.analytics.customers': '客户',
            'supplier.analytics.productViews': '产品浏览量',
            'supplier.analytics.vsLastMonth': '与上月相比',
            'supplier.analytics.vsLastPeriod': '与上期相比',
            'supplier.analytics.salesEvolution': '销售演变',
            'supplier.analytics.topProducts': '热销产品',
            'supplier.analytics.customerAnalytics': '客户分析',
            'supplier.analytics.performanceMetrics': '性能指标',
            'supplier.analytics.trend.up': '上升',
            'supplier.analytics.trend.down': '下降',
            'supplier.analytics.trend.stable': '稳定',
            'supplier.analytics.currency': '€',
            'supplier.analytics.percentage': '%',
            'supplier.analytics.views': '浏览量',
            'supplier.analytics.orders.unit': '订单',
            'supplier.analytics.customers.unit': '客户'
        },
        ar: {
            'supplier.analytics.title': 'التحليلات',
            'supplier.analytics.subtitle': 'تحليل أداء مبيعاتك',
            'supplier.analytics.back': 'العودة إلى لوحة التحكم',
            'supplier.analytics.refresh': 'تحديث',
            'supplier.analytics.export': 'تصدير',
            'supplier.analytics.period.1month': 'شهر واحد',
            'supplier.analytics.period.3months': '3 أشهر',
            'supplier.analytics.period.6months': '6 أشهر',
            'supplier.analytics.period.1year': 'سنة واحدة',
            'supplier.analytics.revenue': 'الإيرادات',
            'supplier.analytics.orders': 'الطلبات',
            'supplier.analytics.customers': 'العملاء',
            'supplier.analytics.productViews': 'مشاهدات المنتج',
            'supplier.analytics.vsLastMonth': 'مقابل الشهر الماضي',
            'supplier.analytics.vsLastPeriod': 'مقابل الفترة السابقة',
            'supplier.analytics.salesEvolution': 'تطور المبيعات',
            'supplier.analytics.topProducts': 'المنتجات الأكثر مبيعاً',
            'supplier.analytics.customerAnalytics': 'تحليل العملاء',
            'supplier.analytics.performanceMetrics': 'مؤشرات الأداء',
            'supplier.analytics.trend.up': 'في ارتفاع',
            'supplier.analytics.trend.down': 'في انخفاض',
            'supplier.analytics.trend.stable': 'مستقر',
            'supplier.analytics.currency': '€',
            'supplier.analytics.percentage': '%',
            'supplier.analytics.views': 'مشاهدات',
            'supplier.analytics.orders.unit': 'طلبات',
            'supplier.analytics.customers.unit': 'عملاء'
        },
        pt: {
            'supplier.analytics.title': 'Análises',
            'supplier.analytics.subtitle': 'Analise o desempenho das suas vendas',
            'supplier.analytics.back': 'Voltar ao painel',
            'supplier.analytics.refresh': 'Atualizar',
            'supplier.analytics.export': 'Exportar',
            'supplier.analytics.period.1month': '1 mês',
            'supplier.analytics.period.3months': '3 meses',
            'supplier.analytics.period.6months': '6 meses',
            'supplier.analytics.period.1year': '1 ano',
            'supplier.analytics.revenue': 'Receita',
            'supplier.analytics.orders': 'Pedidos',
            'supplier.analytics.customers': 'Clientes',
            'supplier.analytics.productViews': 'Visualizações de produto',
            'supplier.analytics.vsLastMonth': 'vs mês passado',
            'supplier.analytics.vsLastPeriod': 'vs período anterior',
            'supplier.analytics.salesEvolution': 'Evolução das vendas',
            'supplier.analytics.topProducts': 'Produtos mais vendidos',
            'supplier.analytics.customerAnalytics': 'Análise de clientes',
            'supplier.analytics.performanceMetrics': 'Métricas de desempenho',
            'supplier.analytics.trend.up': 'Em alta',
            'supplier.analytics.trend.down': 'Em baixa',
            'supplier.analytics.trend.stable': 'Estável',
            'supplier.analytics.currency': '€',
            'supplier.analytics.percentage': '%',
            'supplier.analytics.views': 'visualizações',
            'supplier.analytics.orders.unit': 'pedidos',
            'supplier.analytics.customers.unit': 'clientes'
        },
        nl: {
            'supplier.analytics.title': 'Analytics',
            'supplier.analytics.subtitle': 'Analyseer uw verkoopprestaties',
            'supplier.analytics.back': 'Terug naar dashboard',
            'supplier.analytics.refresh': 'Vernieuwen',
            'supplier.analytics.export': 'Exporteren',
            'supplier.analytics.period.1month': '1 maand',
            'supplier.analytics.period.3months': '3 maanden',
            'supplier.analytics.period.6months': '6 maanden',
            'supplier.analytics.period.1year': '1 jaar',
            'supplier.analytics.revenue': 'Omzet',
            'supplier.analytics.orders': 'Bestellingen',
            'supplier.analytics.customers': 'Klanten',
            'supplier.analytics.productViews': 'Productweergaven',
            'supplier.analytics.vsLastMonth': 'vs vorige maand',
            'supplier.analytics.vsLastPeriod': 'vs vorige periode',
            'supplier.analytics.salesEvolution': 'Verkoopontwikkeling',
            'supplier.analytics.topProducts': 'Topproducten',
            'supplier.analytics.customerAnalytics': 'Klantanalyse',
            'supplier.analytics.performanceMetrics': 'Prestatiemetrieken',
            'supplier.analytics.trend.up': 'Stijgend',
            'supplier.analytics.trend.down': 'Dalend',
            'supplier.analytics.trend.stable': 'Stabiel',
            'supplier.analytics.currency': '€',
            'supplier.analytics.percentage': '%',
            'supplier.analytics.views': 'weergaven',
            'supplier.analytics.orders.unit': 'bestellingen',
            'supplier.analytics.customers.unit': 'klanten'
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

            // Ajouter les nouvelles traductions analytics
            for (const [key, value] of Object.entries(langTranslations)) {
                if (!content.translation[key]) {
                    content.translation[key] = value;
                    addedCount++;
                }
            }

            // Sauvegarder le fichier
            fs.writeFileSync(filePath, JSON.stringify(content, null, 2), 'utf8');

            console.log(`✅ ${lang}.json: ${addedCount} nouvelles clés analytics ajoutées`);
            totalAdded += addedCount;

        } catch (error) {
            console.error(`❌ Erreur avec ${lang}.json:`, error.message);
        }
    }

    console.log(`\n🎉 Total: ${totalAdded} nouvelles traductions analytics ajoutées dans ${languages.length} langues`);
}

// Exécuter la fonction
addAnalyticsTranslationsToAllLanguages();

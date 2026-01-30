const fs = require('fs');
const path = require('path');

// Nouvelles clés de traduction spécifiques aux fournisseurs et autres sections
const newTranslationKeys = {
    // Clés supplier.products manquantes
    'supplier.products.title': 'Gestion des Produits',
    'supplier.products.manage': 'Gérez vos produits et votre catalogue',
    'supplier.products.add': 'Ajouter un produit',
    'supplier.products.subtitle': 'Gérez votre catalogue de produits',
    'supplier.products.autosave': 'Sauvegarde automatique activée',
    'supplier.products.synced': 'Synchronisé avec l\'onglet Découvrir',
    'supplier.products.search': 'Rechercher un produit',
    'supplier.products.allCategories': 'Toutes les catégories',
    'supplier.products.addProduct': 'Ajouter un produit',
    'supplier.products.back': 'Retour',
    'supplier.products.success.updated': 'Produit mis à jour',
    'supplier.products.success.added': 'Produit ajouté',
    'supplier.products.success.deleted': 'Produit supprimé',
    'supplier.products.success.reset': 'Produits réinitialisés par défaut',
    'supplier.products.error.save': 'Erreur lors de la sauvegarde',
    'supplier.products.confirm.delete': 'Êtes-vous sûr de vouloir supprimer ce produit ?',
    'supplier.products.confirm.reset': 'Êtes-vous sûr de vouloir réinitialiser tous les produits ?',
    'supplier.products.table.product': 'Produit',
    'supplier.products.table.category': 'Catégorie',
    'supplier.products.table.price': 'Prix',
    'supplier.products.table.stock': 'Stock',
    'supplier.products.table.actions': 'Actions',

    // Clés search.filter manquantes
    'search.filter.allCategories': 'Toutes les catégories',
    'search.filter.name': 'Nom du produit',
    'search.filter.category': 'Catégorie',
    'search.filter.moq': 'Quantité minimum (MOQ)',
    'search.filter.priceRange': 'Fourchette de prix',
    'search.filter.minPrice': 'Prix minimum',
    'search.filter.maxPrice': 'Prix maximum',
    'search.filter.ce': 'Certifié CE',

    // Autres clés importantes vues dans l'interface
    'sauvegarde.automatique.active': 'Sauvegarde automatique activée',
    'total.produits': 'Total produits',
    'vues.ce.mois': 'Vues ce mois',
    'note.moyenne': 'Note moyenne',
    'en.stock': 'En stock',
    'search.filter.allCategories': 'Toutes les catégories',
    'Electronique': 'Électronique',
    'plus.lue': 'Plus lue',
    'en.stock': 'En stock',

    // Messages de statut
    'sauvegarde.automatique.active': 'Sauvegarde automatique activée',
    'synchronise.avec.onglet.decouvrir': 'Synchronisé avec l\'onglet Découvrir',

    // Actions et boutons
    'supplier.products.resetDefault': 'Réinitialiser par défaut',
    'supplier.products.deleteConfirm': 'Confirmer la suppression',
    'supplier.products.list.title': 'Liste des produits',
    'supplier.products.stats.total': 'Total',
    'supplier.products.stats.inStock': 'En stock',
    'supplier.products.stats.rating': 'Note',
    'supplier.products.stats.views': 'Vues',
    'supplier.products.inStock': 'En stock'
};

function addNewTranslationsToAllLanguages() {
    const languages = ['fr', 'en', 'es', 'zh', 'ar', 'pt', 'nl'];
    const localeDir = path.join(__dirname, 'src', 'locales');

    // Traductions pour chaque langue
    const translations = {
        fr: newTranslationKeys,
        en: {
            'supplier.products.title': 'Product Management',
            'supplier.products.manage': 'Manage your products and catalog',
            'supplier.products.add': 'Add product',
            'supplier.products.subtitle': 'Manage your product catalog',
            'supplier.products.autosave': 'Auto-save enabled',
            'supplier.products.synced': 'Synced with Discover tab',
            'supplier.products.search': 'Search product',
            'supplier.products.allCategories': 'All categories',
            'supplier.products.addProduct': 'Add product',
            'supplier.products.back': 'Back',
            'supplier.products.success.updated': 'Product updated',
            'supplier.products.success.added': 'Product added',
            'supplier.products.success.deleted': 'Product deleted',
            'supplier.products.success.reset': 'Products reset to default',
            'supplier.products.error.save': 'Error saving',
            'supplier.products.confirm.delete': 'Are you sure you want to delete this product?',
            'supplier.products.confirm.reset': 'Are you sure you want to reset all products?',
            'supplier.products.table.product': 'Product',
            'supplier.products.table.category': 'Category',
            'supplier.products.table.price': 'Price',
            'supplier.products.table.stock': 'Stock',
            'supplier.products.table.actions': 'Actions',
            'search.filter.allCategories': 'All categories',
            'search.filter.name': 'Product name',
            'search.filter.category': 'Category',
            'search.filter.moq': 'Minimum quantity (MOQ)',
            'search.filter.priceRange': 'Price range',
            'search.filter.minPrice': 'Minimum price',
            'search.filter.maxPrice': 'Maximum price',
            'search.filter.ce': 'CE Certified',
            'sauvegarde.automatique.active': 'Auto-save enabled',
            'total.produits': 'Total products',
            'vues.ce.mois': 'Views this month',
            'note.moyenne': 'Average rating',
            'en.stock': 'In stock',
            'Electronique': 'Electronics',
            'plus.lue': 'Most viewed',
            'synchronise.avec.onglet.decouvrir': 'Synced with Discover tab',
            'supplier.products.resetDefault': 'Reset to default',
            'supplier.products.deleteConfirm': 'Confirm deletion',
            'supplier.products.list.title': 'Product list',
            'supplier.products.stats.total': 'Total',
            'supplier.products.stats.inStock': 'In stock',
            'supplier.products.stats.rating': 'Rating',
            'supplier.products.stats.views': 'Views',
            'supplier.products.inStock': 'In stock'
        },
        es: {
            'supplier.products.title': 'Gestión de Productos',
            'supplier.products.manage': 'Gestiona tus productos y catálogo',
            'supplier.products.add': 'Agregar producto',
            'supplier.products.subtitle': 'Gestiona tu catálogo de productos',
            'supplier.products.autosave': 'Guardado automático activado',
            'supplier.products.synced': 'Sincronizado con pestaña Descubrir',
            'supplier.products.search': 'Buscar producto',
            'supplier.products.allCategories': 'Todas las categorías',
            'supplier.products.addProduct': 'Agregar producto',
            'supplier.products.back': 'Volver',
            'supplier.products.success.updated': 'Producto actualizado',
            'supplier.products.success.added': 'Producto agregado',
            'supplier.products.success.deleted': 'Producto eliminado',
            'supplier.products.success.reset': 'Productos restablecidos por defecto',
            'supplier.products.error.save': 'Error al guardar',
            'supplier.products.confirm.delete': '¿Estás seguro de que quieres eliminar este producto?',
            'supplier.products.confirm.reset': '¿Estás seguro de que quieres restablecer todos los productos?',
            'supplier.products.table.product': 'Producto',
            'supplier.products.table.category': 'Categoría',
            'supplier.products.table.price': 'Precio',
            'supplier.products.table.stock': 'Stock',
            'supplier.products.table.actions': 'Acciones',
            'search.filter.allCategories': 'Todas las categorías',
            'search.filter.name': 'Nombre del producto',
            'search.filter.category': 'Categoría',
            'search.filter.moq': 'Cantidad mínima (MOQ)',
            'search.filter.priceRange': 'Rango de precios',
            'search.filter.minPrice': 'Precio mínimo',
            'search.filter.maxPrice': 'Precio máximo',
            'search.filter.ce': 'Certificado CE',
            'sauvegarde.automatique.active': 'Guardado automático activado',
            'total.produits': 'Total productos',
            'vues.ce.mois': 'Vistas este mes',
            'note.moyenne': 'Calificación promedio',
            'en.stock': 'En stock',
            'Electronique': 'Electrónica',
            'plus.lue': 'Más visto',
            'synchronise.avec.onglet.decouvrir': 'Sincronizado con pestaña Descubrir',
            'supplier.products.resetDefault': 'Restablecer por defecto',
            'supplier.products.deleteConfirm': 'Confirmar eliminación',
            'supplier.products.list.title': 'Lista de productos',
            'supplier.products.stats.total': 'Total',
            'supplier.products.stats.inStock': 'En stock',
            'supplier.products.stats.rating': 'Calificación',
            'supplier.products.stats.views': 'Vistas',
            'supplier.products.inStock': 'En stock'
        },
        zh: {
            'supplier.products.title': '产品管理',
            'supplier.products.manage': '管理您的产品和目录',
            'supplier.products.add': '添加产品',
            'supplier.products.subtitle': '管理您的产品目录',
            'supplier.products.autosave': '自动保存已启用',
            'supplier.products.synced': '与发现选项卡同步',
            'supplier.products.search': '搜索产品',
            'supplier.products.allCategories': '所有类别',
            'supplier.products.addProduct': '添加产品',
            'supplier.products.back': '返回',
            'supplier.products.success.updated': '产品已更新',
            'supplier.products.success.added': '产品已添加',
            'supplier.products.success.deleted': '产品已删除',
            'supplier.products.success.reset': '产品已重置为默认',
            'supplier.products.error.save': '保存错误',
            'supplier.products.confirm.delete': '您确定要删除此产品吗？',
            'supplier.products.confirm.reset': '您确定要重置所有产品吗？',
            'supplier.products.table.product': '产品',
            'supplier.products.table.category': '类别',
            'supplier.products.table.price': '价格',
            'supplier.products.table.stock': '库存',
            'supplier.products.table.actions': '操作',
            'search.filter.allCategories': '所有类别',
            'search.filter.name': '产品名称',
            'search.filter.category': '类别',
            'search.filter.moq': '最小数量 (MOQ)',
            'search.filter.priceRange': '价格范围',
            'search.filter.minPrice': '最低价格',
            'search.filter.maxPrice': '最高价格',
            'search.filter.ce': 'CE认证',
            'sauvegarde.automatique.active': '自动保存已启用',
            'total.produits': '总产品',
            'vues.ce.mois': '本月浏览量',
            'note.moyenne': '平均评分',
            'en.stock': '有库存',
            'Electronique': '电子产品',
            'plus.lue': '最受关注',
            'synchronise.avec.onglet.decouvrir': '与发现选项卡同步',
            'supplier.products.resetDefault': '重置为默认',
            'supplier.products.deleteConfirm': '确认删除',
            'supplier.products.list.title': '产品列表',
            'supplier.products.stats.total': '总计',
            'supplier.products.stats.inStock': '有库存',
            'supplier.products.stats.rating': '评分',
            'supplier.products.stats.views': '浏览量',
            'supplier.products.inStock': '有库存'
        },
        ar: {
            'supplier.products.title': 'إدارة المنتجات',
            'supplier.products.manage': 'إدارة منتجاتك وكتالوجك',
            'supplier.products.add': 'إضافة منتج',
            'supplier.products.subtitle': 'إدارة كتالوج منتجاتك',
            'supplier.products.autosave': 'الحفظ التلقائي مفعل',
            'supplier.products.synced': 'متزامن مع علامة الاستكشاف',
            'supplier.products.search': 'البحث عن منتج',
            'supplier.products.allCategories': 'جميع الفئات',
            'supplier.products.addProduct': 'إضافة منتج',
            'supplier.products.back': 'العودة',
            'supplier.products.success.updated': 'تم تحديث المنتج',
            'supplier.products.success.added': 'تم إضافة المنتج',
            'supplier.products.success.deleted': 'تم حذف المنتج',
            'supplier.products.success.reset': 'تم إعادة تعيين المنتجات إلى الافتراضي',
            'supplier.products.error.save': 'خطأ في الحفظ',
            'supplier.products.confirm.delete': 'هل أنت متأكد من أنك تريد حذف هذا المنتج؟',
            'supplier.products.confirm.reset': 'هل أنت متأكد من أنك تريد إعادة تعيين جميع المنتجات؟',
            'supplier.products.table.product': 'المنتج',
            'supplier.products.table.category': 'الفئة',
            'supplier.products.table.price': 'السعر',
            'supplier.products.table.stock': 'المخزون',
            'supplier.products.table.actions': 'الإجراءات',
            'search.filter.allCategories': 'جميع الفئات',
            'search.filter.name': 'اسم المنتج',
            'search.filter.category': 'الفئة',
            'search.filter.moq': 'الكمية الدنيا (MOQ)',
            'search.filter.priceRange': 'نطاق السعر',
            'search.filter.minPrice': 'السعر الأدنى',
            'search.filter.maxPrice': 'السعر الأقصى',
            'search.filter.ce': 'معتمد CE',
            'sauvegarde.automatique.active': 'الحفظ التلقائي مفعل',
            'total.produits': 'إجمالي المنتجات',
            'vues.ce.mois': 'المشاهدات هذا الشهر',
            'note.moyenne': 'التقييم المتوسط',
            'en.stock': 'متوفر',
            'Electronique': 'الإلكترونيات',
            'plus.lue': 'الأكثر مشاهدة',
            'synchronise.avec.onglet.decouvrir': 'متزامن مع علامة الاستكشاف',
            'supplier.products.resetDefault': 'إعادة تعيين إلى الافتراضي',
            'supplier.products.deleteConfirm': 'تأكيد الحذف',
            'supplier.products.list.title': 'قائمة المنتجات',
            'supplier.products.stats.total': 'المجموع',
            'supplier.products.stats.inStock': 'متوفر',
            'supplier.products.stats.rating': 'التقييم',
            'supplier.products.stats.views': 'المشاهدات',
            'supplier.products.inStock': 'متوفر'
        },
        pt: {
            'supplier.products.title': 'Gestão de Produtos',
            'supplier.products.manage': 'Gerencie seus produtos e catálogo',
            'supplier.products.add': 'Adicionar produto',
            'supplier.products.subtitle': 'Gerencie seu catálogo de produtos',
            'supplier.products.autosave': 'Salvamento automático ativado',
            'supplier.products.synced': 'Sincronizado com aba Descobrir',
            'supplier.products.search': 'Pesquisar produto',
            'supplier.products.allCategories': 'Todas as categorias',
            'supplier.products.addProduct': 'Adicionar produto',
            'supplier.products.back': 'Voltar',
            'supplier.products.success.updated': 'Produto atualizado',
            'supplier.products.success.added': 'Produto adicionado',
            'supplier.products.success.deleted': 'Produto excluído',
            'supplier.products.success.reset': 'Produtos redefinidos para padrão',
            'supplier.products.error.save': 'Erro ao salvar',
            'supplier.products.confirm.delete': 'Tem certeza de que deseja excluir este produto?',
            'supplier.products.confirm.reset': 'Tem certeza de que deseja redefinir todos os produtos?',
            'supplier.products.table.product': 'Produto',
            'supplier.products.table.category': 'Categoria',
            'supplier.products.table.price': 'Preço',
            'supplier.products.table.stock': 'Estoque',
            'supplier.products.table.actions': 'Ações',
            'search.filter.allCategories': 'Todas as categorias',
            'search.filter.name': 'Nome do produto',
            'search.filter.category': 'Categoria',
            'search.filter.moq': 'Quantidade mínima (MOQ)',
            'search.filter.priceRange': 'Faixa de preço',
            'search.filter.minPrice': 'Preço mínimo',
            'search.filter.maxPrice': 'Preço máximo',
            'search.filter.ce': 'Certificado CE',
            'sauvegarde.automatique.active': 'Salvamento automático ativado',
            'total.produits': 'Total de produtos',
            'vues.ce.mois': 'Visualizações este mês',
            'note.moyenne': 'Avaliação média',
            'en.stock': 'Em estoque',
            'Electronique': 'Eletrônicos',
            'plus.lue': 'Mais visualizado',
            'synchronise.avec.onglet.decouvrir': 'Sincronizado com aba Descobrir',
            'supplier.products.resetDefault': 'Redefinir para padrão',
            'supplier.products.deleteConfirm': 'Confirmar exclusão',
            'supplier.products.list.title': 'Lista de produtos',
            'supplier.products.stats.total': 'Total',
            'supplier.products.stats.inStock': 'Em estoque',
            'supplier.products.stats.rating': 'Avaliação',
            'supplier.products.stats.views': 'Visualizações',
            'supplier.products.inStock': 'Em estoque'
        },
        nl: {
            'supplier.products.title': 'Productbeheer',
            'supplier.products.manage': 'Beheer uw producten en catalogus',
            'supplier.products.add': 'Product toevoegen',
            'supplier.products.subtitle': 'Beheer uw productcatalogus',
            'supplier.products.autosave': 'Auto-opslaan ingeschakeld',
            'supplier.products.synced': 'Gesynchroniseerd met Ontdekken tab',
            'supplier.products.search': 'Product zoeken',
            'supplier.products.allCategories': 'Alle categorieën',
            'supplier.products.addProduct': 'Product toevoegen',
            'supplier.products.back': 'Terug',
            'supplier.products.success.updated': 'Product bijgewerkt',
            'supplier.products.success.added': 'Product toegevoegd',
            'supplier.products.success.deleted': 'Product verwijderd',
            'supplier.products.success.reset': 'Producten gereset naar standaard',
            'supplier.products.error.save': 'Fout bij opslaan',
            'supplier.products.confirm.delete': 'Weet je zeker dat je dit product wilt verwijderen?',
            'supplier.products.confirm.reset': 'Weet je zeker dat je alle producten wilt resetten?',
            'supplier.products.table.product': 'Product',
            'supplier.products.table.category': 'Categorie',
            'supplier.products.table.price': 'Prijs',
            'supplier.products.table.stock': 'Voorraad',
            'supplier.products.table.actions': 'Acties',
            'search.filter.allCategories': 'Alle categorieën',
            'search.filter.name': 'Productnaam',
            'search.filter.category': 'Categorie',
            'search.filter.moq': 'Minimum hoeveelheid (MOQ)',
            'search.filter.priceRange': 'Prijsbereik',
            'search.filter.minPrice': 'Minimum prijs',
            'search.filter.maxPrice': 'Maximum prijs',
            'search.filter.ce': 'CE Gecertificeerd',
            'sauvegarde.automatique.active': 'Auto-opslaan ingeschakeld',
            'total.produits': 'Totaal producten',
            'vues.ce.mois': 'Weergaven deze maand',
            'note.moyenne': 'Gemiddelde beoordeling',
            'en.stock': 'Op voorraad',
            'Electronique': 'Elektronica',
            'plus.lue': 'Meest bekeken',
            'synchronise.avec.onglet.decouvrir': 'Gesynchroniseerd met Ontdekken tab',
            'supplier.products.resetDefault': 'Reset naar standaard',
            'supplier.products.deleteConfirm': 'Bevestig verwijdering',
            'supplier.products.list.title': 'Productlijst',
            'supplier.products.stats.total': 'Totaal',
            'supplier.products.stats.inStock': 'Op voorraad',
            'supplier.products.stats.rating': 'Beoordeling',
            'supplier.products.stats.views': 'Weergaven',
            'supplier.products.inStock': 'Op voorraad'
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

            // Ajouter les nouvelles traductions
            for (const [key, value] of Object.entries(langTranslations)) {
                if (!content.translation[key]) {
                    content.translation[key] = value;
                    addedCount++;
                }
            }

            // Sauvegarder le fichier
            fs.writeFileSync(filePath, JSON.stringify(content, null, 2), 'utf8');

            console.log(`✅ ${lang}.json: ${addedCount} nouvelles clés supplémentaires ajoutées`);
            totalAdded += addedCount;

        } catch (error) {
            console.error(`❌ Erreur avec ${lang}.json:`, error.message);
        }
    }

    console.log(`\n🎉 Total: ${totalAdded} nouvelles traductions supplémentaires ajoutées dans ${languages.length} langues`);
}

// Exécuter la fonction
addNewTranslationsToAllLanguages();

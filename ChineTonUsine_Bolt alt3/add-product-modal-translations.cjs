const fs = require('fs');
const path = require('path');

// Nouvelles clés de traduction pour les modales de produit
const productModalTranslationKeys = {
    // Titres des modales
    'product.modal.addTitle': 'Ajouter un produit',
    'product.modal.editTitle': 'Modifier le produit',

    // Champs du formulaire
    'product.modal.productName': 'Nom du produit',
    'product.modal.productNamePlaceholder': 'Entrez le nom du produit',
    'product.modal.productId': 'ID Produit',
    'product.modal.productIdPlaceholder': 'Entrez l\'ID du produit',
    'product.modal.description': 'Description',
    'product.modal.descriptionPlaceholder': 'Décrivez votre produit en détail',
    'product.modal.factoryPrice': 'Prix usine',
    'product.modal.factoryPricePlaceholder': 'Prix en euros',

    // Stock et commandes
    'stock.disponible': 'Stock disponible',
    'Commande minimum': 'Commande minimum',
    'Catégorie': 'Catégorie',

    // Tags et images
    'product.modal.addTag': 'Ajouter un tag',
    'product.modal.maxImages': 'Maximum 10 images',
    'tags': 'Mots-clés',

    // Actions
    'product.modal.cancel': 'Annuler',
    'product.modal.save': 'Sauvegarder',
    'product.modal.saving': 'Sauvegarde...',

    // Messages
    'product.modal.success.added': 'Produit ajouté avec succès',
    'product.modal.success.updated': 'Produit modifié avec succès',
    'product.modal.error.save': 'Erreur lors de la sauvegarde',
    'product.modal.error.required': 'Ce champ est requis',

    // Validations
    'product.modal.validation.nameRequired': 'Le nom du produit est requis',
    'product.modal.validation.priceRequired': 'Le prix est requis',
    'product.modal.validation.descriptionRequired': 'La description est requise',
    'product.modal.validation.categoryRequired': 'La catégorie est requise'
};

function addProductModalTranslationsToAllLanguages() {
    const languages = ['fr', 'en', 'es', 'zh', 'ar', 'pt', 'nl'];
    const localeDir = path.join(__dirname, 'src', 'locales');

    // Traductions pour chaque langue
    const translations = {
        fr: productModalTranslationKeys,
        en: {
            'product.modal.addTitle': 'Add Product',
            'product.modal.editTitle': 'Edit Product',
            'product.modal.productName': 'Product Name',
            'product.modal.productNamePlaceholder': 'Enter product name',
            'product.modal.productId': 'Product ID',
            'product.modal.productIdPlaceholder': 'Enter product ID',
            'product.modal.description': 'Description',
            'product.modal.descriptionPlaceholder': 'Describe your product in detail',
            'product.modal.factoryPrice': 'Factory Price',
            'product.modal.factoryPricePlaceholder': 'Price in euros',
            'stock.disponible': 'Available Stock',
            'Commande minimum': 'Minimum Order',
            'Catégorie': 'Category',
            'product.modal.addTag': 'Add tag',
            'product.modal.maxImages': 'Maximum 10 images',
            'tags': 'Tags',
            'product.modal.cancel': 'Cancel',
            'product.modal.save': 'Save',
            'product.modal.saving': 'Saving...',
            'product.modal.success.added': 'Product added successfully',
            'product.modal.success.updated': 'Product updated successfully',
            'product.modal.error.save': 'Error saving',
            'product.modal.error.required': 'This field is required',
            'product.modal.validation.nameRequired': 'Product name is required',
            'product.modal.validation.priceRequired': 'Price is required',
            'product.modal.validation.descriptionRequired': 'Description is required',
            'product.modal.validation.categoryRequired': 'Category is required'
        },
        es: {
            'product.modal.addTitle': 'Agregar Producto',
            'product.modal.editTitle': 'Editar Producto',
            'product.modal.productName': 'Nombre del Producto',
            'product.modal.productNamePlaceholder': 'Ingrese el nombre del producto',
            'product.modal.productId': 'ID del Producto',
            'product.modal.productIdPlaceholder': 'Ingrese el ID del producto',
            'product.modal.description': 'Descripción',
            'product.modal.descriptionPlaceholder': 'Describa su producto en detalle',
            'product.modal.factoryPrice': 'Precio de Fábrica',
            'product.modal.factoryPricePlaceholder': 'Precio en euros',
            'stock.disponible': 'Stock Disponible',
            'Commande minimum': 'Pedido Mínimo',
            'Catégorie': 'Categoría',
            'product.modal.addTag': 'Agregar etiqueta',
            'product.modal.maxImages': 'Máximo 10 imágenes',
            'tags': 'Etiquetas',
            'product.modal.cancel': 'Cancelar',
            'product.modal.save': 'Guardar',
            'product.modal.saving': 'Guardando...',
            'product.modal.success.added': 'Producto agregado exitosamente',
            'product.modal.success.updated': 'Producto actualizado exitosamente',
            'product.modal.error.save': 'Error al guardar',
            'product.modal.error.required': 'Este campo es requerido',
            'product.modal.validation.nameRequired': 'El nombre del producto es requerido',
            'product.modal.validation.priceRequired': 'El precio es requerido',
            'product.modal.validation.descriptionRequired': 'La descripción es requerida',
            'product.modal.validation.categoryRequired': 'La categoría es requerida'
        },
        zh: {
            'product.modal.addTitle': '添加产品',
            'product.modal.editTitle': '编辑产品',
            'product.modal.productName': '产品名称',
            'product.modal.productNamePlaceholder': '输入产品名称',
            'product.modal.productId': '产品ID',
            'product.modal.productIdPlaceholder': '输入产品ID',
            'product.modal.description': '描述',
            'product.modal.descriptionPlaceholder': '详细描述您的产品',
            'product.modal.factoryPrice': '出厂价',
            'product.modal.factoryPricePlaceholder': '欧元价格',
            'stock.disponible': '可用库存',
            'Commande minimum': '最小订单',
            'Catégorie': '类别',
            'product.modal.addTag': '添加标签',
            'product.modal.maxImages': '最多10张图片',
            'tags': '标签',
            'product.modal.cancel': '取消',
            'product.modal.save': '保存',
            'product.modal.saving': '保存中...',
            'product.modal.success.added': '产品添加成功',
            'product.modal.success.updated': '产品更新成功',
            'product.modal.error.save': '保存错误',
            'product.modal.error.required': '此字段为必填项',
            'product.modal.validation.nameRequired': '产品名称为必填项',
            'product.modal.validation.priceRequired': '价格为必填项',
            'product.modal.validation.descriptionRequired': '描述为必填项',
            'product.modal.validation.categoryRequired': '类别为必填项'
        },
        ar: {
            'product.modal.addTitle': 'إضافة منتج',
            'product.modal.editTitle': 'تعديل المنتج',
            'product.modal.productName': 'اسم المنتج',
            'product.modal.productNamePlaceholder': 'أدخل اسم المنتج',
            'product.modal.productId': 'معرف المنتج',
            'product.modal.productIdPlaceholder': 'أدخل معرف المنتج',
            'product.modal.description': 'الوصف',
            'product.modal.descriptionPlaceholder': 'اوصف منتجك بالتفصيل',
            'product.modal.factoryPrice': 'سعر المصنع',
            'product.modal.factoryPricePlaceholder': 'السعر بالیورو',
            'stock.disponible': 'المخزون المتاح',
            'Commande minimum': 'الحد الأدنى للطلب',
            'Catégorie': 'الفئة',
            'product.modal.addTag': 'إضافة علامة',
            'product.modal.maxImages': 'حد أقصى 10 صور',
            'tags': 'العلامات',
            'product.modal.cancel': 'إلغاء',
            'product.modal.save': 'حفظ',
            'product.modal.saving': 'جاري الحفظ...',
            'product.modal.success.added': 'تم إضافة المنتج بنجاح',
            'product.modal.success.updated': 'تم تحديث المنتج بنجاح',
            'product.modal.error.save': 'خطأ في الحفظ',
            'product.modal.error.required': 'هذا الحقل مطلوب',
            'product.modal.validation.nameRequired': 'اسم المنتج مطلوب',
            'product.modal.validation.priceRequired': 'السعر مطلوب',
            'product.modal.validation.descriptionRequired': 'الوصف مطلوب',
            'product.modal.validation.categoryRequired': 'الفئة مطلوبة'
        },
        pt: {
            'product.modal.addTitle': 'Adicionar Produto',
            'product.modal.editTitle': 'Editar Produto',
            'product.modal.productName': 'Nome do Produto',
            'product.modal.productNamePlaceholder': 'Digite o nome do produto',
            'product.modal.productId': 'ID do Produto',
            'product.modal.productIdPlaceholder': 'Digite o ID do produto',
            'product.modal.description': 'Descrição',
            'product.modal.descriptionPlaceholder': 'Descreva seu produto em detalhes',
            'product.modal.factoryPrice': 'Preço de Fábrica',
            'product.modal.factoryPricePlaceholder': 'Preço em euros',
            'stock.disponible': 'Estoque Disponível',
            'Commande minimum': 'Pedido Mínimo',
            'Catégorie': 'Categoria',
            'product.modal.addTag': 'Adicionar tag',
            'product.modal.maxImages': 'Máximo 10 imagens',
            'tags': 'Tags',
            'product.modal.cancel': 'Cancelar',
            'product.modal.save': 'Salvar',
            'product.modal.saving': 'Salvando...',
            'product.modal.success.added': 'Produto adicionado com sucesso',
            'product.modal.success.updated': 'Produto atualizado com sucesso',
            'product.modal.error.save': 'Erro ao salvar',
            'product.modal.error.required': 'Este campo é obrigatório',
            'product.modal.validation.nameRequired': 'Nome do produto é obrigatório',
            'product.modal.validation.priceRequired': 'Preço é obrigatório',
            'product.modal.validation.descriptionRequired': 'Descrição é obrigatória',
            'product.modal.validation.categoryRequired': 'Categoria é obrigatória'
        },
        nl: {
            'product.modal.addTitle': 'Product Toevoegen',
            'product.modal.editTitle': 'Product Bewerken',
            'product.modal.productName': 'Productnaam',
            'product.modal.productNamePlaceholder': 'Voer productnaam in',
            'product.modal.productId': 'Product ID',
            'product.modal.productIdPlaceholder': 'Voer product ID in',
            'product.modal.description': 'Beschrijving',
            'product.modal.descriptionPlaceholder': 'Beschrijf uw product in detail',
            'product.modal.factoryPrice': 'Fabrieks Prijs',
            'product.modal.factoryPricePlaceholder': 'Prijs in euro',
            'stock.disponible': 'Beschikbare Voorraad',
            'Commande minimum': 'Minimum Bestelling',
            'Catégorie': 'Categorie',
            'product.modal.addTag': 'Tag toevoegen',
            'product.modal.maxImages': 'Maximum 10 afbeeldingen',
            'tags': 'Tags',
            'product.modal.cancel': 'Annuleren',
            'product.modal.save': 'Opslaan',
            'product.modal.saving': 'Opslaan...',
            'product.modal.success.added': 'Product succesvol toegevoegd',
            'product.modal.success.updated': 'Product succesvol bijgewerkt',
            'product.modal.error.save': 'Fout bij opslaan',
            'product.modal.error.required': 'Dit veld is verplicht',
            'product.modal.validation.nameRequired': 'Productnaam is verplicht',
            'product.modal.validation.priceRequired': 'Prijs is verplicht',
            'product.modal.validation.descriptionRequired': 'Beschrijving is verplicht',
            'product.modal.validation.categoryRequired': 'Categorie is verplicht'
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

            // Ajouter les nouvelles traductions product modal
            for (const [key, value] of Object.entries(langTranslations)) {
                if (!content.translation[key]) {
                    content.translation[key] = value;
                    addedCount++;
                }
            }

            // Sauvegarder le fichier
            fs.writeFileSync(filePath, JSON.stringify(content, null, 2), 'utf8');

            console.log(`✅ ${lang}.json: ${addedCount} nouvelles clés product modal ajoutées`);
            totalAdded += addedCount;

        } catch (error) {
            console.error(`❌ Erreur avec ${lang}.json:`, error.message);
        }
    }

    console.log(`\n🎉 Total: ${totalAdded} nouvelles traductions product modal ajoutées dans ${languages.length} langues`);
}

// Exécuter la fonction
addProductModalTranslationsToAllLanguages();

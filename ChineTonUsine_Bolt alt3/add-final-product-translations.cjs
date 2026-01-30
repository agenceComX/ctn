const fs = require('fs');
const path = require('path');

// Dernières clés critiques à ajouter
const finalTranslations = {
    // Clés importantes pour les pages produits
    "notFoundTitle": {
        fr: "Produit non trouvé",
        en: "Product not found",
        es: "Producto no encontrado",
        ar: "المنتج غير موجود",
        zh: "找不到产品",
        pt: "Produto não encontrado",
        nl: "Product niet gevonden"
    },
    "backToSearch": {
        fr: "Retour à la recherche",
        en: "Back to search",
        es: "Volver a la búsqueda",
        ar: "العودة إلى البحث",
        zh: "返回搜索",
        pt: "Voltar à pesquisa",
        nl: "Terug naar zoeken"
    },
    "backToResults": {
        fr: "Retour aux résultats",
        en: "Back to results",
        es: "Volver a los resultados",
        ar: "العودة إلى النتائج",
        zh: "返回结果",
        pt: "Voltar aos resultados",
        nl: "Terug naar resultaten"
    },
    "ce": {
        fr: "CE",
        en: "CE",
        es: "CE",
        ar: "CE",
        zh: "CE",
        pt: "CE",
        nl: "CE"
    },
    "category": {
        fr: "Catégorie",
        en: "Category",
        es: "Categoría",
        ar: "الفئة",
        zh: "类别",
        pt: "Categoria",
        nl: "Categorie"
    },
    "unit": {
        fr: "Unité",
        en: "Unit",
        es: "Unidad",
        ar: "الوحدة",
        zh: "单位",
        pt: "Unidade",
        nl: "Eenheid"
    },
    "contactSupplier": {
        fr: "Contacter le fournisseur",
        en: "Contact supplier",
        es: "Contactar proveedor",
        ar: "اتصل بالمورد",
        zh: "联系供应商",
        pt: "Contactar fornecedor",
        nl: "Contact leverancier"
    },
    "requestSample": {
        fr: "Demander un échantillon",
        en: "Request sample",
        es: "Solicitar muestra",
        ar: "طلب عينة",
        zh: "索要样品",
        pt: "Solicitar amostra",
        nl: "Monster aanvragen"
    },
    "removeFromFavorites": {
        fr: "Retirer des favoris",
        en: "Remove from favorites",
        es: "Eliminar de favoritos",
        ar: "إزالة من المفضلة",
        zh: "从收藏夹中删除",
        pt: "Remover dos favoritos",
        nl: "Verwijderen uit favorieten"
    },
    "addToFavorites": {
        fr: "Ajouter aux favoris",
        en: "Add to favorites",
        es: "Añadir a favoritos",
        ar: "أضف إلى المفضلة",
        zh: "添加到收藏夹",
        pt: "Adicionar aos favoritos",
        nl: "Toevoegen aan favorieten"
    },
    "minOrderQuantity": {
        fr: "Quantité minimale de commande",
        en: "Minimum order quantity",
        es: "Cantidad mínima de pedido",
        ar: "الحد الأدنى لكمية الطلب",
        zh: "最小订购量",
        pt: "Quantidade mínima de encomenda",
        nl: "Minimale bestelhoeveelheid"
    },
    "units": {
        fr: "unités",
        en: "units",
        es: "unidades",
        ar: "الوحدات",
        zh: "单位",
        pt: "unidades",
        nl: "eenheden"
    },
    "supplier": {
        fr: "Fournisseur",
        en: "Supplier",
        es: "Proveedor",
        ar: "المورد",
        zh: "供应商",
        pt: "Fornecedor",
        nl: "Leverancier"
    },
    "certifications": {
        fr: "Certifications",
        en: "Certifications",
        es: "Certificaciones",
        ar: "الشهادات",
        zh: "认证",
        pt: "Certificações",
        nl: "Certificaten"
    },
    "ceCertified": {
        fr: "Certifié CE",
        en: "CE Certified",
        es: "Certificado CE",
        ar: "معتمد CE",
        zh: "CE认证",
        pt: "Certificado CE",
        nl: "CE Gecertificeerd"
    },
    "notCeCertified": {
        fr: "Non certifié CE",
        en: "Not CE Certified",
        es: "No certificado CE",
        ar: "غير معتمد CE",
        zh: "未获CE认证",
        pt: "Não certificado CE",
        nl: "Niet CE Gecertificeerd"
    },
    "specifications": {
        fr: "Spécifications",
        en: "Specifications",
        es: "Especificaciones",
        ar: "المواصفات",
        zh: "规格",
        pt: "Especificações",
        nl: "Specificaties"
    },
    "specs.brand": {
        fr: "Marque",
        en: "Brand",
        es: "Marca",
        ar: "العلامة التجارية",
        zh: "品牌",
        pt: "Marca",
        nl: "Merk"
    },
    "specs.origin": {
        fr: "Origine",
        en: "Origin",
        es: "Origen",
        ar: "المنشأ",
        zh: "产地",
        pt: "Origem",
        nl: "Oorsprong"
    },
    "specs.style": {
        fr: "Style",
        en: "Style",
        es: "Estilo",
        ar: "النمط",
        zh: "风格",
        pt: "Estilo",
        nl: "Stijl"
    },
    "specs.modelNumber": {
        fr: "Numéro de modèle",
        en: "Model number",
        es: "Número de modelo",
        ar: "رقم الطراز",
        zh: "型号",
        pt: "Número do modelo",
        nl: "Modelnummer"
    },
    "specs.application": {
        fr: "Application",
        en: "Application",
        es: "Aplicación",
        ar: "التطبيق",
        zh: "应用",
        pt: "Aplicação",
        nl: "Toepassing"
    },
    "specs.material": {
        fr: "Matériau",
        en: "Material",
        es: "Material",
        ar: "المادة",
        zh: "材料",
        pt: "Material",
        nl: "Materiaal"
    },
    // Quelques clés spécifiques françaises manquantes
    "retour.aux.produits": {
        en: "Back to products",
        es: "Volver a productos",
        ar: "العودة إلى المنتجات",
        zh: "返回产品",
        pt: "Voltar aos produtos",
        nl: "Terug naar producten"
    },
    "disponibles": {
        en: "available",
        es: "disponibles",
        ar: "متاح",
        zh: "可用",
        pt: "disponíveis",
        nl: "beschikbaar"
    },
    "jours": {
        en: "days",
        es: "días",
        ar: "أيام",
        zh: "天",
        pt: "dias",
        nl: "dagen"
    },
    "caracteristiques": {
        en: "characteristics",
        es: "características",
        ar: "الخصائص",
        zh: "特征",
        pt: "características",
        nl: "kenmerken"
    },
    "produits.similaires": {
        en: "similar products",
        es: "productos similares",
        ar: "منتجات مماثلة",
        zh: "相似产品",
        pt: "produtos similares",
        nl: "vergelijkbare producten"
    },
    "sampleRequestPrefix": {
        fr: "Demande d'échantillon pour",
        en: "Sample request for",
        es: "Solicitud de muestra para",
        ar: "طلب عينة لـ",
        zh: "样品申请",
        pt: "Pedido de amostra para",
        nl: "Monsteraanvraag voor"
    }
};

// Langues supportées
const languages = ['fr', 'en', 'es', 'ar', 'zh', 'pt', 'nl'];

console.log('🚀 AJOUT DES TRADUCTIONS FINALES POUR LES PAGES PRODUITS');
console.log('========================================================');

// Fonction pour charger et sauvegarder les fichiers de traduction
function updateTranslationFile(lang) {
    const filePath = `src/locales/${lang}.json`;

    try {
        // Lire le fichier existant
        const content = fs.readFileSync(filePath, 'utf-8');
        const translations = JSON.parse(content);

        let added = 0;
        let existing = 0;

        // Ajouter les nouvelles traductions
        Object.keys(finalTranslations).forEach(key => {
            const translation = finalTranslations[key];

            if (lang === 'fr') {
                // Pour le français, la clé est déjà présente ou on l'ajoute
                if (!translations.translation.hasOwnProperty(key)) {
                    translations.translation[key] = translation.fr;
                    added++;
                } else {
                    existing++;
                }
            } else {
                // Pour les autres langues
                if (translation[lang]) {
                    if (!translations.translation.hasOwnProperty(key)) {
                        translations.translation[key] = translation[lang];
                        added++;
                    } else {
                        existing++;
                    }
                }
            }
        });

        // Sauvegarder le fichier mis à jour
        fs.writeFileSync(filePath, JSON.stringify(translations, null, 2), 'utf-8');

        console.log(`✅ ${lang.toUpperCase()}: ${added} clés ajoutées, ${existing} existantes ignorées`);

    } catch (error) {
        console.error(`❌ Erreur pour ${lang}:`, error.message);
    }
}

// Traiter tous les fichiers de langues
languages.forEach(lang => {
    updateTranslationFile(lang);
});

console.log('\n🎉 Traitement terminé !');
console.log('📋 Toutes les clés critiques ont été ajoutées aux fichiers de traduction.');
console.log('🔄 Redémarrez le serveur de développement pour appliquer les changements.');

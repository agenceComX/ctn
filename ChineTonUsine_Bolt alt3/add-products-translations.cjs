const fs = require('fs');
const path = require('path');

// Définir les traductions pour tous les termes utilisés dans ProductsPageB2B
const productsTranslations = {
    ar: {
        "erreur": "خطأ",
        "ressayer": "حاول مرة أخرى",
        "filtres": "المرشحات",
        "catgorie": "الفئة",
        "min": "الحد الأدنى",
        "max": "الحد الأقصى",
        "vrifi": "تم التحقق",
        "quantit": "الكمية",
        "contacter": "اتصل",
        "aucun.produit.trouv": "لا توجد منتجات",
        "effacer.les.filtres": "مسح المرشحات",
        "prix.unitaire": "سعر الوحدة",
        "moq": "أقل كمية للطلب",
        "voir.dtails": "عرض التفاصيل",
        "ajouter.au.devis": "إضافة للعرض"
    },
    zh: {
        "erreur": "错误",
        "ressayer": "重试",
        "filtres": "筛选器",
        "catgorie": "类别",
        "min": "最小",
        "max": "最大",
        "vrifi": "已验证",
        "quantit": "数量",
        "contacter": "联系",
        "aucun.produit.trouv": "未找到产品",
        "effacer.les.filtres": "清除筛选器",
        "prix.unitaire": "单价",
        "moq": "最小订购量",
        "voir.dtails": "查看详情",
        "ajouter.au.devis": "添加到报价"
    },
    pt: {
        "erreur": "erro",
        "ressayer": "tentar novamente",
        "filtres": "filtros",
        "catgorie": "categoria",
        "min": "mínimo",
        "max": "máximo",
        "vrifi": "verificado",
        "quantit": "quantidade",
        "contacter": "contactar",
        "aucun.produit.trouv": "nenhum produto encontrado",
        "effacer.les.filtres": "limpar filtros",
        "prix.unitaire": "preço unitário",
        "moq": "quantidade mínima",
        "voir.dtails": "ver detalhes",
        "ajouter.au.devis": "adicionar à cotação"
    },
    nl: {
        "erreur": "fout",
        "ressayer": "opnieuw proberen",
        "filtres": "filters",
        "catgorie": "categorie",
        "min": "minimum",
        "max": "maximum",
        "vrifi": "geverifieerd",
        "quantit": "hoeveelheid",
        "contacter": "contacteren",
        "aucun.produit.trouv": "geen producten gevonden",
        "effacer.les.filtres": "filters wissen",
        "prix.unitaire": "eenheidsprijs",
        "moq": "minimum bestelhoeveelheid",
        "voir.dtails": "details bekijken",
        "ajouter.au.devis": "toevoegen aan offerte"
    }
};

function addProductsTranslations() {
    const localesDir = path.join(__dirname, 'src', 'locales');

    Object.keys(productsTranslations).forEach(lang => {
        const filePath = path.join(localesDir, `${lang}.json`);

        if (fs.existsSync(filePath)) {
            try {
                const content = fs.readFileSync(filePath, 'utf8');
                const data = JSON.parse(content);

                // Ajouter les nouvelles traductions au niveau translation
                if (!data.translation) {
                    data.translation = {};
                }

                const newTranslations = productsTranslations[lang];
                Object.keys(newTranslations).forEach(key => {
                    data.translation[key] = newTranslations[key];
                });

                // Écrire le fichier avec une indentation propre
                fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf8');
                console.log(`✅ Traductions produits ajoutées pour ${lang}.json`);

            } catch (error) {
                console.error(`❌ Erreur lors de la mise à jour de ${lang}.json:`, error);
            }
        } else {
            console.log(`⚠️ Fichier ${lang}.json non trouvé`);
        }
    });
}

console.log('🚀 Ajout des traductions pour la page produits...');
addProductsTranslations();
console.log('✅ Traductions produits terminées !');

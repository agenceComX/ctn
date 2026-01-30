const fs = require('fs');
const path = require('path');

// Traductions supplémentaires pour les composants produits
const additionalProductsTranslations = {
    ar: {
        "voir.dtail": "عرض التفاصيل",
        "voir.liste": "عرض القائمة",
        "produits.disponibles": "المنتجات المتاحة",
        "unite": "وحدة",
        "stock": "المخزون",
        "prix.par.unite": "السعر لكل وحدة",
        "disponible.en.stock": "متاح في المخزون",
        "rupture.stock": "نفد من المخزون",
        "ajouter.panier": "إضافة إلى السلة",
        "commander.maintenant": "اطلب الآن"
    },
    zh: {
        "voir.dtail": "查看详情",
        "voir.liste": "查看列表",
        "produits.disponibles": "可用产品",
        "unite": "单位",
        "stock": "库存",
        "prix.par.unite": "单价",
        "disponible.en.stock": "现货供应",
        "rupture.stock": "缺货",
        "ajouter.panier": "添加到购物车",
        "commander.maintenant": "立即订购"
    },
    pt: {
        "voir.dtail": "ver detalhes",
        "voir.liste": "ver lista",
        "produits.disponibles": "produtos disponíveis",
        "unite": "unidade",
        "stock": "stock",
        "prix.par.unite": "preço por unidade",
        "disponible.en.stock": "em stock",
        "rupture.stock": "fora de stock",
        "ajouter.panier": "adicionar ao carrinho",
        "commander.maintenant": "encomendar agora"
    },
    nl: {
        "voir.dtail": "details bekijken",
        "voir.liste": "lijst bekijken",
        "produits.disponibles": "beschikbare producten",
        "unite": "eenheid",
        "stock": "voorraad",
        "prix.par.unite": "prijs per eenheid",
        "disponible.en.stock": "op voorraad",
        "rupture.stock": "uitverkocht",
        "ajouter.panier": "toevoegen aan winkelwagen",
        "commander.maintenant": "nu bestellen"
    }
};

function addAdditionalProductsTranslations() {
    const localesDir = path.join(__dirname, 'src', 'locales');

    Object.keys(additionalProductsTranslations).forEach(lang => {
        const filePath = path.join(localesDir, `${lang}.json`);

        if (fs.existsSync(filePath)) {
            try {
                const content = fs.readFileSync(filePath, 'utf8');
                const data = JSON.parse(content);

                // Ajouter les nouvelles traductions au niveau translation
                if (!data.translation) {
                    data.translation = {};
                }

                const newTranslations = additionalProductsTranslations[lang];
                Object.keys(newTranslations).forEach(key => {
                    // Ne pas écraser si la clé existe déjà
                    if (!data.translation[key]) {
                        data.translation[key] = newTranslations[key];
                    }
                });

                // Écrire le fichier avec une indentation propre
                fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf8');
                console.log(`✅ Traductions supplémentaires ajoutées pour ${lang}.json`);

            } catch (error) {
                console.error(`❌ Erreur lors de la mise à jour de ${lang}.json:`, error);
            }
        } else {
            console.log(`⚠️ Fichier ${lang}.json non trouvé`);
        }
    });
}

console.log('🚀 Ajout des traductions supplémentaires pour les produits...');
addAdditionalProductsTranslations();
console.log('✅ Traductions supplémentaires terminées !');

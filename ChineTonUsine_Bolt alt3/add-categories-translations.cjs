const fs = require('fs');
const path = require('path');

// Traductions des catégories de produits
const categoriesTranslations = {
    ar: {
        "categories.toutes": "الكل",
        "categories.electronique": "الإلكترونيات",
        "categories.mode": "الموضة",
        "categories.bagagerie": "الأمتعة",
        "categories.maison": "المنزل",
        "categories.accessoires": "الإكسسوارات",
        // Également utiles
        "produits.b2b": "منتجات B2B",
        "produits.disponibles.firebase": "المنتجات المتاحة في Firebase",
        "id.firebase": "معرف Firebase"
    },
    zh: {
        "categories.toutes": "全部",
        "categories.electronique": "电子产品",
        "categories.mode": "时尚",
        "categories.bagagerie": "箱包",
        "categories.maison": "家居",
        "categories.accessoires": "配件",
        // Également utiles
        "produits.b2b": "B2B产品",
        "produits.disponibles.firebase": "Firebase中的可用产品",
        "id.firebase": "Firebase ID"
    },
    pt: {
        "categories.toutes": "todas",
        "categories.electronique": "eletrónica",
        "categories.mode": "moda",
        "categories.bagagerie": "bagagem",
        "categories.maison": "casa",
        "categories.accessoires": "acessórios",
        // Également utiles
        "produits.b2b": "produtos B2B",
        "produits.disponibles.firebase": "produtos disponíveis no Firebase",
        "id.firebase": "ID Firebase"
    },
    nl: {
        "categories.toutes": "alle",
        "categories.electronique": "elektronica",
        "categories.mode": "mode",
        "categories.bagagerie": "bagage",
        "categories.maison": "huis",
        "categories.accessoires": "accessoires",
        // Également utiles
        "produits.b2b": "B2B producten",
        "produits.disponibles.firebase": "beschikbare producten in Firebase",
        "id.firebase": "Firebase ID"
    }
};

function addCategoriesTranslations() {
    const localesDir = path.join(__dirname, 'src', 'locales');

    Object.keys(categoriesTranslations).forEach(lang => {
        const filePath = path.join(localesDir, `${lang}.json`);

        if (fs.existsSync(filePath)) {
            try {
                const content = fs.readFileSync(filePath, 'utf8');
                const data = JSON.parse(content);

                // Ajouter les nouvelles traductions au niveau translation
                if (!data.translation) {
                    data.translation = {};
                }

                const newTranslations = categoriesTranslations[lang];
                Object.keys(newTranslations).forEach(key => {
                    // Ne pas écraser si la clé existe déjà
                    if (!data.translation[key]) {
                        data.translation[key] = newTranslations[key];
                    }
                });

                // Écrire le fichier avec une indentation propre
                fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf8');
                console.log(`✅ Traductions des catégories ajoutées pour ${lang}.json`);

            } catch (error) {
                console.error(`❌ Erreur lors de la mise à jour de ${lang}.json:`, error);
            }
        } else {
            console.log(`⚠️ Fichier ${lang}.json non trouvé`);
        }
    });
}

console.log('🚀 Ajout des traductions des catégories de produits...');
addCategoriesTranslations();
console.log('✅ Traductions des catégories terminées !');

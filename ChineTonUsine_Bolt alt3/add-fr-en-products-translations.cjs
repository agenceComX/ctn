const fs = require('fs');
const path = require('path');

// Traductions pour le français et l'anglais
const additionalTranslations = {
    fr: {
        "erreur": "erreur",
        "ressayer": "réessayer",
        "filtres": "filtres",
        "catgorie": "catégorie",
        "min": "min",
        "max": "max",
        "vrifi": "vérifié",
        "quantit": "quantité",
        "contacter": "contacter",
        "aucun.produit.trouv": "aucun produit trouvé",
        "effacer.les.filtres": "effacer les filtres",
        "prix.unitaire": "prix unitaire",
        "moq": "quantité minimum",
        "voir.dtails": "voir détails",
        "ajouter.au.devis": "ajouter au devis",
        "voir.dtail": "voir détail",
        "voir.liste": "voir liste",
        "produits.disponibles": "produits disponibles",
        "unite": "unité",
        "stock": "stock",
        "prix.par.unite": "prix par unité",
        "disponible.en.stock": "disponible en stock",
        "rupture.stock": "rupture de stock",
        "ajouter.panier": "ajouter au panier",
        "commander.maintenant": "commander maintenant",
        "categories.toutes": "toutes",
        "categories.electronique": "électronique",
        "categories.mode": "mode",
        "categories.bagagerie": "bagagerie",
        "categories.maison": "maison",
        "categories.accessoires": "accessoires",
        "produits.b2b": "produits B2B",
        "produits.disponibles.firebase": "produits disponibles Firebase",
        "id.firebase": "ID Firebase"
    },
    en: {
        "erreur": "error",
        "ressayer": "try again",
        "filtres": "filters",
        "catgorie": "category",
        "min": "min",
        "max": "max",
        "vrifi": "verified",
        "quantit": "quantity",
        "contacter": "contact",
        "aucun.produit.trouv": "no products found",
        "effacer.les.filtres": "clear filters",
        "prix.unitaire": "unit price",
        "moq": "minimum order quantity",
        "voir.dtails": "view details",
        "ajouter.au.devis": "add to quote",
        "voir.dtail": "view detail",
        "voir.liste": "view list",
        "produits.disponibles": "available products",
        "unite": "unit",
        "stock": "stock",
        "prix.par.unite": "price per unit",
        "disponible.en.stock": "available in stock",
        "rupture.stock": "out of stock",
        "ajouter.panier": "add to cart",
        "commander.maintenant": "order now",
        "categories.toutes": "all",
        "categories.electronique": "electronics",
        "categories.mode": "fashion",
        "categories.bagagerie": "luggage",
        "categories.maison": "home",
        "categories.accessoires": "accessories",
        "produits.b2b": "B2B products",
        "produits.disponibles.firebase": "available products Firebase",
        "id.firebase": "Firebase ID"
    }
};

function addFrenchAndEnglishTranslations() {
    const localesDir = path.join(__dirname, 'src', 'locales');

    Object.keys(additionalTranslations).forEach(lang => {
        const filePath = path.join(localesDir, `${lang}.json`);

        try {
            let data = {};

            // Lire le fichier existant ou créer un nouveau
            if (fs.existsSync(filePath)) {
                const content = fs.readFileSync(filePath, 'utf8');
                data = JSON.parse(content);
            }

            // S'assurer que la section translation existe
            if (!data.translation) {
                data.translation = {};
            }

            const newTranslations = additionalTranslations[lang];
            Object.keys(newTranslations).forEach(key => {
                // Ajouter seulement si la clé n'existe pas déjà
                if (!data.translation[key]) {
                    data.translation[key] = newTranslations[key];
                }
            });

            // Écrire le fichier avec une indentation propre
            fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf8');
            console.log(`✅ Traductions produits ajoutées pour ${lang}.json`);

        } catch (error) {
            console.error(`❌ Erreur lors de la mise à jour de ${lang}.json:`, error);
        }
    });
}

console.log('🚀 Ajout des traductions français et anglais pour la page produits...');
addFrenchAndEnglishTranslations();
console.log('✅ Traductions français et anglais terminées !');

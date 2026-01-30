const fs = require('fs');
const path = require('path');

// Traductions espagnoles pour la page produits
const spanishTranslations = {
    "erreur": "error",
    "ressayer": "intentar de nuevo",
    "filtres": "filtros",
    "catgorie": "categoría",
    "min": "mín",
    "max": "máx",
    "vrifi": "verificado",
    "quantit": "cantidad",
    "contacter": "contactar",
    "aucun.produit.trouv": "no se encontraron productos",
    "effacer.les.filtres": "borrar filtros",
    "prix.unitaire": "precio unitario",
    "moq": "cantidad mínima de pedido",
    "voir.dtails": "ver detalles",
    "ajouter.au.devis": "agregar a cotización",
    "voir.dtail": "ver detalle",
    "voir.liste": "ver lista",
    "produits.disponibles": "productos disponibles",
    "unite": "unidad",
    "stock": "stock",
    "prix.par.unite": "precio por unidad",
    "disponible.en.stock": "disponible en stock",
    "rupture.stock": "agotado",
    "ajouter.panier": "agregar al carrito",
    "commander.maintenant": "pedir ahora",
    "categories.toutes": "todas",
    "categories.electronique": "electrónica",
    "categories.mode": "moda",
    "categories.bagagerie": "equipaje",
    "categories.maison": "hogar",
    "categories.accessoires": "accesorios",
    "produits.b2b": "productos B2B",
    "produits.disponibles.firebase": "productos disponibles Firebase",
    "id.firebase": "ID Firebase",
    "total": "total"
};

function addSpanishTranslations() {
    const localesDir = path.join(__dirname, 'src', 'locales');
    const filePath = path.join(localesDir, 'es.json');

    try {
        let data = {};

        // Lire le fichier existant
        if (fs.existsSync(filePath)) {
            const content = fs.readFileSync(filePath, 'utf8');
            data = JSON.parse(content);
        }

        // S'assurer que la section translation existe
        if (!data.translation) {
            data.translation = {};
        }

        // Ajouter les nouvelles traductions
        Object.keys(spanishTranslations).forEach(key => {
            // Ajouter seulement si la clé n'existe pas déjà
            if (!data.translation[key]) {
                data.translation[key] = spanishTranslations[key];
            }
        });

        // Écrire le fichier avec une indentation propre
        fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf8');
        console.log(`✅ Traductions espagnoles ajoutées pour es.json`);
        console.log(`📊 ${Object.keys(spanishTranslations).length} clés ajoutées`);

    } catch (error) {
        console.error(`❌ Erreur lors de la mise à jour de es.json:`, error);
    }
}

console.log('🇪🇸 Ajout des traductions espagnoles pour la page produits...');
addSpanishTranslations();
console.log('✅ Traductions espagnoles terminées !');

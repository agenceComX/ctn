import { initializeApp } from 'firebase/app';
import { getFirestore, collection, getDocs } from 'firebase/firestore';

// Configuration Firebase
const firebaseConfig = {
    apiKey: "AIzaSyAPg7G0QumifGQmMJGTlToNUrw0epPL4X8",
    authDomain: "chine-ton-usine-2c999.firebaseapp.com",
    projectId: "chine-ton-usine-2c999",
    storageBucket: "chine-ton-usine-2c999.firebasestorage.app",
    messagingSenderId: "528021984213",
    appId: "1:528021984213:web:9d5e249e7c6c2ddcd1635c",
    measurementId: "G-23BQZPXP86"
};

// Initialiser Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

function extractProductName(data) {
    if (typeof data.name === 'string') {
        return data.name;
    }
    if (data.name && typeof data.name === 'object' && data.name.fr) {
        return data.name.fr;
    }
    if (data.name && typeof data.name === 'object' && data.name.en) {
        return data.name.en;
    }
    return 'Nom indéterminé';
}

async function getProductsMapping() {
    console.log('🔍 GÉNÉRATION DU MAPPING PRODUITS POUR LA RECHERCHE :\n');

    try {
        const productsRef = collection(db, 'products');
        const snapshot = await getDocs(productsRef);

        const productMappings = [];

        snapshot.forEach((docSnapshot) => {
            const data = docSnapshot.data();
            const productName = extractProductName(data);
            const docId = docSnapshot.id;

            productMappings.push({
                id: docId,
                name: productName,
                searchTerms: [
                    productName.toLowerCase(),
                    ...productName.toLowerCase().split(' '),
                    ...productName.toLowerCase().split(' ').filter(word => word.length > 3)
                ]
            });
        });

        console.log('📋 MAPPING PRODUITS GÉNÉRÉS :');
        productMappings.forEach(product => {
            console.log(`📦 "${product.name}"`);
            console.log(`   ID: ${product.id}`);
            console.log(`   Termes de recherche: ${product.searchTerms.join(', ')}`);
            console.log('   ---');
        });

        // Génération du fichier TypeScript
        const tsContent = `// Mapping automatique des produits pour la recherche
// Généré automatiquement - Ne pas modifier manuellement

export interface ProductMapping {
  id: string;
  name: string;
  searchTerms: string[];
}

export const productMappings: ProductMapping[] = ${JSON.stringify(productMappings, null, 2)};

// Fonction de recherche de produit par nom
export function findProductByName(searchQuery: string): ProductMapping | null {
  const query = searchQuery.toLowerCase().trim();
  
  // Recherche exacte d'abord
  for (const product of productMappings) {
    if (product.name.toLowerCase() === query) {
      return product;
    }
  }
  
  // Recherche partielle
  for (const product of productMappings) {
    if (product.searchTerms.some(term => term.includes(query) || query.includes(term))) {
      return product;
    }
  }
  
  return null;
}

// Fonction pour obtenir l'URL de la fiche produit
export function getProductDetailUrl(productId: string): string {
  return \`/product/\${productId}\`;
}
`;

        // Écriture du fichier
        const fs = await import('fs');
        fs.writeFileSync('./src/data/productSearchMapping.ts', tsContent);

        console.log('\n✅ Fichier productSearchMapping.ts généré avec succès !');
        console.log(`📊 ${productMappings.length} produits mappés pour la recherche`);

    } catch (error) {
        console.error('❌ Erreur lors de la génération du mapping:', error.message);
    }
}

getProductsMapping();

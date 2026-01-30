// Script pour ajouter plus de produits abordables vendus en lot
const { initializeApp } = require('firebase/app');
const { getFirestore, collection, addDoc } = require('firebase/firestore');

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

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// Produits supplémentaires abordables
const moreAffordableProducts = [
    {
        name: 'Batteries Externes 5000mAh Lot de 15',
        description: 'Lot de 15 batteries externes compactes 5000mAh avec double port USB et LED.',
        longDescription: `Pack professionnel de 15 batteries externes 5000mAh ultra-compactes, idéales pour la revente ou cadeaux d'entreprise.

Capacité réelle certifiée 5000mAh avec chipset de protection avancé. Double port USB pour recharge simultanée de 2 appareils. Indicateur LED 4 niveaux précis.

Format carte de crédit épaisseur 12mm seulement. Compatible avec tous smartphones, tablettes et appareils USB. Certification CE et garantie 12 mois.`,
        price: 2.95,
        moq: 75, // Minimum 75 pièces (5 lots de 15)
        category: 'Électronique',
        images: [
            'https://images.unsplash.com/photo-1585979542925-f4c7c52b1c1c?w=800&h=800&fit=crop&auto=format',
            'https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=800&h=800&fit=crop&auto=format',
            'https://images.unsplash.com/photo-1605811748877-9a78b0b9c2b5?w=800&h=800&fit=crop&auto=format',
            'https://images.unsplash.com/photo-1609592806003-c8b24c4e16db?w=800&h=800&fit=crop&auto=format',
            'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=800&fit=crop&auto=format'
        ],
        supplier: {
            id: 'powerbank_supplier_001',
            name: 'Portable Power Technologies',
            location: 'Shenzhen, Chine',
            rating: 4.9,
            verified: true,
            responseTime: '< 1h',
            email: 'wholesale@portablepower.cn'
        },
        stock: 12000,
        tags: ['5000mAh', 'Compact', 'Double USB', 'Pack 15', 'Premium'],
        specifications: {
            'Capacité': '5000mAh réels',
            'Entrée': '5V 2A (Micro-USB)',
            'Sortie': '2x USB 5V 2.1A',
            'Indicateur': 'LED 4 niveaux',
            'Dimensions': '95x63x12mm',
            'Poids': '135g',
            'Conditionnement': 'Pack de 15'
        },
        discount: {
            minQty: 300,
            percentage: 20
        }
    },
    {
        name: 'Adaptateurs Secteur Multi-Prises Pack 12',
        description: 'Lot de 12 adaptateurs secteur 4 prises avec 2 ports USB, protection surtension.',
        longDescription: `Pack professionnel de 12 adaptateurs secteur multi-prises pour usage professionnel ou revente.

Chaque adaptateur dispose de 4 prises secteur françaises + 2 ports USB intelligents avec détection automatique du courant optimal. Protection contre surtensions et courts-circuits.

Voyant LED de fonctionnement et interrupteur marche/arrêt. Câble d'alimentation 1.5m. Design compact pour bureaux, hôtels, espaces de co-working.`,
        price: 3.75,
        moq: 60, // Minimum 60 pièces (5 lots de 12)
        category: 'Électronique',
        images: [
            'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=800&h=800&fit=crop&auto=format',
            'https://images.unsplash.com/photo-1609167830220-7164aa360951?w=800&h=800&fit=crop&auto=format',
            'https://images.unsplash.com/photo-1621570180008-3be2e4bbf56b?w=800&h=800&fit=crop&auto=format',
            'https://images.unsplash.com/photo-1574944985070-8f3ebc6b79d2?w=800&h=800&fit=crop&auto=format'
        ],
        supplier: {
            id: 'adapter_supplier_001',
            name: 'Electrical Solutions Pro',
            location: 'Wenzhou, Chine',
            rating: 4.6,
            verified: true,
            responseTime: '< 4h',
            email: 'pro@electricalsolutions.cn'
        },
        stock: 8000,
        tags: ['4 prises', '2 USB', 'Protection', 'Pack 12', 'Professionnel'],
        specifications: {
            'Prises secteur': '4 prises françaises',
            'Ports USB': '2 ports intelligents',
            'Puissance totale': '2500W max',
            'USB sortie': '5V 2.4A total',
            'Protection': 'Surtension + court-circuit',
            'Câble': '1.5m',
            'Conditionnement': 'Pack de 12'
        },
        discount: {
            minQty: 240,
            percentage: 25
        }
    },
    {
        name: 'Housses Ordinateur Portable 15" Lot 10',
        description: 'Lot de 10 housses ordinateur portable 15", néoprène étanche avec poignées renforcées.',
        longDescription: `Pack professionnel de 10 housses pour ordinateur portable 15 pouces, idéales pour la revente ou équipement d'entreprise.

Fabriquées en néoprène premium imperméable avec fermeture éclair YKK haute qualité. Poignées renforcées et bandoulière amovible incluse.

Protection optimale contre chocs, rayures et projections d'eau. Poche frontale pour souris et câbles. Design unisexe intemporel disponible en noir ou gris.`,
        price: 4.25,
        moq: 50, // Minimum 50 pièces (5 lots de 10)
        category: 'Bagagerie',
        images: [
            'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&h=800&fit=crop&auto=format',
            'https://images.unsplash.com/photo-1581605405669-fcdf81165afa?w=800&h=800&fit=crop&auto=format',
            'https://images.unsplash.com/photo-1622560480654-d96214fdc887?w=800&h=800&fit=crop&auto=format',
            'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&h=800&fit=crop&auto=format',
            'https://images.unsplash.com/photo-1581605405669-fcdf81165afa?w=800&h=800&fit=crop&auto=format'
        ],
        supplier: {
            id: 'laptop_bags_supplier_001',
            name: 'Computer Bags International',
            location: 'Guangzhou, Chine',
            rating: 4.7,
            verified: true,
            responseTime: '< 2h',
            email: 'wholesale@computerbags.cn'
        },
        stock: 15000,
        tags: ['15"', 'Néoprène', 'Étanche', 'Pack 10', 'Business'],
        specifications: {
            'Taille': 'Jusqu\'à 15.6"',
            'Matériau': 'Néoprène premium',
            'Résistance': 'Imperméable',
            'Fermeture': 'Éclair YKK',
            'Poignées': 'Renforcées',
            'Bandoulière': 'Amovible incluse',
            'Conditionnement': 'Pack de 10'
        },
        discount: {
            minQty: 200,
            percentage: 20
        }
    },
    {
        name: 'Tapis de Souris Gaming XXL Pack 8',
        description: 'Lot de 8 tapis de souris gaming XXL 80x40cm, surface textile et base antidérapante.',
        longDescription: `Pack professionnel de 8 tapis de souris gaming XXL format bureau pour gamers et professionnels.

Surface textile premium optimisée pour tous types de souris (optique, laser, gaming). Base en caoutchouc antidérapant ultra-stable qui ne bougera jamais.

Dimensions généreuses 80x40cm pour clavier + souris. Bordures cousues renforcées résistantes à l'usure. Lavable en machine. Design sobre professionnel.`,
        price: 3.50,
        moq: 40, // Minimum 40 pièces (5 lots de 8)
        category: 'Accessoires',
        images: [
            'https://images.unsplash.com/photo-1587831990711-23ca6441447b?w=800&h=800&fit=crop&auto=format',
            'https://images.unsplash.com/photo-1616389182219-e080b4d8c47f?w=800&h=800&fit=crop&auto=format',
            'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&h=800&fit=crop&auto=format',
            'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=800&h=800&fit=crop&auto=format'
        ],
        supplier: {
            id: 'gaming_acc_supplier_001',
            name: 'Gaming Peripherals Co',
            location: 'Shenzhen, Chine',
            rating: 4.5,
            verified: true,
            responseTime: '< 3h',
            email: 'bulk@gamingperipherals.cn'
        },
        stock: 10000,
        tags: ['Gaming', 'XXL', '80x40cm', 'Pack 8', 'Professionnel'],
        specifications: {
            'Dimensions': '80x40cm (XXL)',
            'Épaisseur': '3mm',
            'Surface': 'Textile premium',
            'Base': 'Caoutchouc antidérapant',
            'Bordures': 'Cousues renforcées',
            'Entretien': 'Lavable machine',
            'Conditionnement': 'Pack de 8'
        },
        discount: {
            minQty: 160,
            percentage: 15
        }
    },
    {
        name: 'Clés USB 3.0 32GB Pack de 20',
        description: 'Lot de 20 clés USB 3.0 haute vitesse 32GB, design métal résistant avec attache.',
        longDescription: `Pack professionnel de 20 clés USB 3.0 de 32GB chacune, parfaites pour la distribution en entreprise ou la revente.

Vitesse de lecture jusqu'à 100MB/s et écriture 30MB/s. Boîtier métal résistant aux chocs et rayures. Attache métallique renforcée pour porte-clés.

Compatible tous systèmes d'exploitation. Plug & Play sans driver. Garantie 2 ans fabricant. Conditionnement professionnel avec étiquetage possible.`,
        price: 1.95,
        moq: 100, // Minimum 100 pièces (5 lots de 20)
        category: 'Électronique',
        images: [
            'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=800&h=800&fit=crop&auto=format',
            'https://images.unsplash.com/photo-1609167830220-7164aa360951?w=800&h=800&fit=crop&auto=format',
            'https://images.unsplash.com/photo-1574944985070-8f3ebc6b79d2?w=800&h=800&fit=crop&auto=format',
            'https://images.unsplash.com/photo-1621570180008-3be2e4bbf56b?w=800&h=800&fit=crop&auto=format',
            'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=800&fit=crop&auto=format'
        ],
        supplier: {
            id: 'usb_supplier_001',
            name: 'Digital Storage Solutions',
            location: 'Shenzhen, Chine',
            rating: 4.8,
            verified: true,
            responseTime: '< 1h',
            email: 'wholesale@digitalstorage.cn'
        },
        stock: 30000,
        tags: ['USB 3.0', '32GB', 'Métal', 'Pack 20', 'Professionnel'],
        specifications: {
            'Capacité': '32GB réels',
            'Interface': 'USB 3.0',
            'Lecture': 'Jusqu\'à 100MB/s',
            'Écriture': 'Jusqu\'à 30MB/s',
            'Matériau': 'Métal résistant',
            'Compatibilité': 'Universelle',
            'Conditionnement': 'Pack de 20'
        },
        discount: {
            minQty: 500,
            percentage: 22
        }
    }
];

async function addMoreAffordableProducts() {
    try {
        console.log('💰 AJOUT DE PRODUITS ABORDABLES SUPPLÉMENTAIRES');
        console.log('='.repeat(70));
        console.log('🎯 Prix: 1.95€ - 4.25€ par unité');
        console.log('📦 Vente en lots avec photos multiples');
        console.log('');

        let totalAdded = 0;
        let totalImages = 0;

        for (let i = 0; i < moreAffordableProducts.length; i++) {
            const product = moreAffordableProducts[i];

            console.log(`📦 Ajout du produit ${i + 1}/${moreAffordableProducts.length}: "${product.name}"`);
            console.log(`   💰 Prix unitaire: ${product.price}€`);
            console.log(`   📊 MOQ: ${product.moq} unités`);
            console.log(`   🏷️ Catégorie: ${product.category}`);
            console.log(`   🖼️ Photos: ${product.images.length} angles différents`);
            console.log(`   🏪 Fournisseur: ${product.supplier.name}`);

            const docRef = await addDoc(collection(db, 'products'), product);
            totalAdded++;
            totalImages += product.images.length;

            console.log(`   ✅ Ajouté avec l'ID: ${docRef.id}`);
            console.log('');
        }

        console.log('🎉 MIGRATION TERMINÉE AVEC SUCCÈS !');
        console.log('='.repeat(70));
        console.log('📊 RÉCAPITULATIF FINAL:');
        console.log(`   • Produits ajoutés: ${totalAdded}`);
        console.log(`   • Photos totales: ${totalImages} images HD`);
        console.log(`   • Prix moyen: ${(moreAffordableProducts.reduce((acc, p) => acc + p.price, 0) / moreAffordableProducts.length).toFixed(2)}€`);
        console.log(`   • Prix minimum: ${Math.min(...moreAffordableProducts.map(p => p.price))}€`);
        console.log(`   • Prix maximum: ${Math.max(...moreAffordableProducts.map(p => p.price))}€`);

        console.log('\n📋 NOUVEAUX PRODUITS:');
        moreAffordableProducts.forEach((product, idx) => {
            console.log(`   ${idx + 1}. ${product.name}`);
            console.log(`      💰 ${product.price}€/unité • MOQ: ${product.moq} • 📷 ${product.images.length} photos`);
        });

        console.log('\n🌟 Votre catalogue s\'enrichit de nouveaux produits en lot !');
        console.log('💼 Total: 10 produits abordables pour vos clients B2B !');

    } catch (error) {
        console.error('❌ Erreur lors de l\'ajout des produits:', error);
        console.error('📋 Détails:', error.message);
    }
}

// Exécuter l'ajout
addMoreAffordableProducts();

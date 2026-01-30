// Script pour ajouter des produits à bas prix vendus en lot avec photos multiples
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

// Produits à bas prix vendus en lot avec photos multiples
const affordableProducts = [
    {
        name: 'Câbles USB-C Premium Pack de 50',
        description: 'Lot de 50 câbles USB-C haute qualité 1m, charge rapide et transfert de données.',
        longDescription: `Pack de 50 câbles USB-C de qualité professionnelle, parfaits pour la revente ou l'usage en entreprise.

Chaque câble supporte la charge rapide jusqu'à 3A et le transfert de données USB 3.0. Connecteurs renforcés avec gaine anti-pliure pour une durabilité maximale.

Conditionnement professionnel avec emballage individuel possible. Certifications CE, FCC et RoHS. Garantie fabricant 18 mois.`,
        price: 0.89,
        moq: 200, // Minimum 200 pièces (4 lots de 50)
        category: 'Électronique',
        images: [
            'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=800&fit=crop&auto=format',
            'https://images.unsplash.com/photo-1609167830220-7164aa360951?w=800&h=800&fit=crop&auto=format',
            'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=800&h=800&fit=crop&auto=format',
            'https://images.unsplash.com/photo-1574944985070-8f3ebc6b79d2?w=800&h=800&fit=crop&auto=format'
        ],
        supplier: {
            id: 'cable_supplier_001',
            name: 'Universal Cables Manufacturing',
            location: 'Dongguan, Chine',
            rating: 4.7,
            verified: true,
            responseTime: '< 2h',
            email: 'wholesale@universalcables.cn'
        },
        stock: 50000,
        tags: ['USB-C', 'Charge rapide', 'Pack 50', 'Professionnel', 'Certifié'],
        specifications: {
            'Longueur': '1 mètre',
            'Courant': '3A max',
            'Vitesse données': 'USB 3.0',
            'Matériau': 'TPE renforcé',
            'Connecteurs': 'Nickel plaqué',
            'Conditionnement': 'Pack de 50',
            'Certifications': 'CE, FCC, RoHS'
        },
        discount: {
            minQty: 1000,
            percentage: 20
        }
    },
    {
        name: 'Coques Téléphone Transparentes Lot 100',
        description: 'Lot de 100 coques transparentes universelles, compatible multi-modèles smartphones.',
        longDescription: `Lot professionnel de 100 coques téléphone transparentes, idéal pour boutiques et revendeurs.

Fabriquées en TPU ultra-transparent de haute qualité, ces coques offrent une protection optimale tout en conservant l'esthétique originale du téléphone. 

Découpes précises pour tous les ports et boutons. Compatible avec la charge sans fil. Résistance aux chocs et rayures. Emballage individuel disponible sur demande.`,
        price: 0.52,
        moq: 500, // Minimum 500 pièces (5 lots de 100)
        category: 'Accessoires',
        images: [
            'https://images.unsplash.com/photo-1556656793-08538906a9f8?w=800&h=800&fit=crop&auto=format',
            'https://images.unsplash.com/photo-1565514020179-026b92b84bb6?w=800&h=800&fit=crop&auto=format',
            'https://images.unsplash.com/photo-1571490165200-7e34adba4590?w=800&h=800&fit=crop&auto=format',
            'https://images.unsplash.com/photo-1574944985070-8f3ebc6b79d2?w=800&h=800&fit=crop&auto=format',
            'https://images.unsplash.com/photo-1563203369-26f2e4a5cf84?w=800&h=800&fit=crop&auto=format'
        ],
        supplier: {
            id: 'cases_supplier_001',
            name: 'Mobile Protection Solutions',
            location: 'Shenzhen, Chine',
            rating: 4.6,
            verified: true,
            responseTime: '< 1h',
            email: 'orders@mobileprotection.cn'
        },
        stock: 100000,
        tags: ['Transparent', 'TPU', 'Multi-modèles', 'Lot 100', 'Boutique'],
        specifications: {
            'Matériau': 'TPU ultra-clair',
            'Épaisseur': '1.2mm',
            'Compatibilité': 'Multi-smartphones',
            'Protection': 'Chocs et rayures',
            'Charge sans fil': 'Compatible',
            'Conditionnement': 'Lot de 100',
            'Emballage': 'Disponible séparément'
        },
        discount: {
            minQty: 2000,
            percentage: 25
        }
    },
    {
        name: 'Chargeurs Secteur 2.1A Pack de 25',
        description: 'Lot de 25 chargeurs secteur universels 2.1A avec port USB, compatibles tous appareils.',
        longDescription: `Pack professionnel de 25 chargeurs secteur 2.1A haute qualité pour la revente ou usage professionnel.

Chaque chargeur dispose d'un port USB universel et délivre une puissance stable de 2.1A. Protection contre les surtensions, courts-circuits et surchauffe intégrée.

Design compact et élégant disponible en blanc ou noir. Certification CE obligatoire européenne. Câble USB inclus avec chaque chargeur (1 mètre).`,
        price: 1.25,
        moq: 100, // Minimum 100 pièces (4 lots de 25)
        category: 'Électronique',
        images: [
            'https://images.unsplash.com/photo-1609592806003-c8b24c4e16db?w=800&h=800&fit=crop&auto=format',
            'https://images.unsplash.com/photo-1621570180008-3be2e4bbf56b?w=800&h=800&fit=crop&auto=format',
            'https://images.unsplash.com/photo-1574944985070-8f3ebc6b79d2?w=800&h=800&fit=crop&auto=format',
            'https://images.unsplash.com/photo-1609167830220-7164aa360951?w=800&h=800&fit=crop&auto=format'
        ],
        supplier: {
            id: 'charger_supplier_001',
            name: 'Power Accessories Ltd',
            location: 'Guangzhou, Chine',
            rating: 4.8,
            verified: true,
            responseTime: '< 30min',
            email: 'wholesale@poweraccessories.cn'
        },
        stock: 25000,
        tags: ['2.1A', 'Universel', 'Pack 25', 'CE certifié', 'Sécurisé'],
        specifications: {
            'Puissance': '2.1A / 10.5W',
            'Entrée': '100-240V AC',
            'Sortie': '5V DC 2.1A',
            'Port': '1 USB',
            'Protection': 'Multi-sécurité',
            'Conditionnement': 'Pack de 25',
            'Certification': 'CE, FCC'
        },
        discount: {
            minQty: 500,
            percentage: 18
        }
    },
    {
        name: 'Écouteurs Filaires 3.5mm Lot de 30',
        description: 'Lot de 30 écouteurs filaires jack 3.5mm, qualité audio premium et micro intégré.',
        longDescription: `Pack professionnel de 30 écouteurs filaires haute qualité avec prise jack 3.5mm universelle.

Équipés de drivers haute fidélité pour un son clair et équilibré. Microphone intégré avec fonction mains-libres et télécommande 3 boutons (lecture/pause/volume).

Câble renforcé anti-emmêlement de 1.2m. Embouts en silicone de 3 tailles inclus. Parfaits pour hôtels, écoles, centres d'appels ou revente.`,
        price: 0.75,
        moq: 150, // Minimum 150 pièces (5 lots de 30)
        category: 'Électronique',
        images: [
            'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&h=800&fit=crop&auto=format',
            'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=800&h=800&fit=crop&auto=format',
            'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=800&h=800&fit=crop&auto=format',
            'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800&h=800&fit=crop&auto=format',
            'https://images.unsplash.com/photo-1493020258366-be3ead61c551?w=800&h=800&fit=crop&auto=format'
        ],
        supplier: {
            id: 'audio_supplier_001',
            name: 'Sound Solutions Manufacturing',
            location: 'Shenzhen, Chine',
            rating: 4.5,
            verified: true,
            responseTime: '< 3h',
            email: 'bulk@soundsolutions.cn'
        },
        stock: 45000,
        tags: ['Filaire', '3.5mm', 'Micro', 'Pack 30', 'Professionnel'],
        specifications: {
            'Connecteur': 'Jack 3.5mm',
            'Drivers': '10mm haute fidélité',
            'Réponse': '20Hz-20kHz',
            'Impédance': '32Ω',
            'Microphone': 'Omnidirectionnel',
            'Câble': '1.2m renforcé',
            'Conditionnement': 'Lot de 30'
        },
        discount: {
            minQty: 900,
            percentage: 22
        }
    },
    {
        name: 'Supports Téléphone Voiture Pack 20',
        description: 'Lot de 20 supports téléphone voiture magnétiques universels, fixation grille aération.',
        longDescription: `Pack professionnel de 20 supports téléphone voiture magnétiques pour la revente ou flotte d'entreprise.

Fixation ultra-stable sur grille d'aération avec clip renforcé. Aimants néodyme puissants pour maintien sécurisé même sur routes cahoteuses.

Rotation 360° pour orientation portrait/paysage. Compatible avec tous smartphones avec ou sans coque (plaques métalliques incluses). Installation en 5 secondes.`,
        price: 1.85,
        moq: 100, // Minimum 100 pièces (5 lots de 20)
        category: 'Accessoires',
        images: [
            'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=800&h=800&fit=crop&auto=format',
            'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=800&h=800&fit=crop&auto=format',
            'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&h=800&fit=crop&auto=format',
            'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=800&fit=crop&auto=format'
        ],
        supplier: {
            id: 'car_acc_supplier_001',
            name: 'Auto Accessories International',
            location: 'Ningbo, Chine',
            rating: 4.7,
            verified: true,
            responseTime: '< 2h',
            email: 'sales@autoaccessories.cn'
        },
        stock: 20000,
        tags: ['Magnétique', 'Voiture', 'Universel', 'Pack 20', '360°'],
        specifications: {
            'Fixation': 'Grille d\'aération',
            'Aimants': 'Néodyme haute force',
            'Rotation': '360 degrés',
            'Compatibilité': 'Smartphones universels',
            'Installation': 'Sans outil',
            'Plaques': '4 plaques métalliques incluses',
            'Conditionnement': 'Pack de 20'
        },
        discount: {
            minQty: 400,
            percentage: 15
        }
    }
];

async function addAffordableProducts() {
    try {
        console.log('💰 AJOUT DE PRODUITS ABORDABLES VENDUS EN LOT');
        console.log('='.repeat(65));
        console.log('🎯 Prix: 0.50€ - 5.00€ par unité');
        console.log('📦 Vente en lots avec photos multiples');
        console.log('');

        let totalAdded = 0;
        let totalImages = 0;

        for (let i = 0; i < affordableProducts.length; i++) {
            const product = affordableProducts[i];

            console.log(`📦 Ajout du produit ${i + 1}/${affordableProducts.length}: "${product.name}"`);
            console.log(`   💰 Prix unitaire: ${product.price}€`);
            console.log(`   📊 MOQ: ${product.moq} unités`);
            console.log(`   🏷️ Catégorie: ${product.category}`);
            console.log(`   🖼️ Photos: ${product.images.length} angles différents`);
            console.log(`   🏪 Fournisseur: ${product.supplier.name}`);

            const docRef = await addDoc(collection(db, 'products'), product);
            totalAdded++;
            totalImages += product.images.length;

            console.log(`   ✅ Ajouté avec l'ID: ${docRef.id}`);
            console.log(`   📷 URLs des images:`);
            product.images.forEach((img, idx) => {
                console.log(`      ${idx + 1}. ${img.substring(0, 60)}...`);
            });
            console.log('');
        }

        console.log('🎉 MIGRATION TERMINÉE AVEC SUCCÈS !');
        console.log('='.repeat(65));
        console.log('📊 RÉCAPITULATIF FINAL:');
        console.log(`   • Produits ajoutés: ${totalAdded}`);
        console.log(`   • Photos totales: ${totalImages} images HD`);
        console.log(`   • Prix moyen: ${(affordableProducts.reduce((acc, p) => acc + p.price, 0) / affordableProducts.length).toFixed(2)}€`);
        console.log(`   • Prix minimum: ${Math.min(...affordableProducts.map(p => p.price))}€`);
        console.log(`   • Prix maximum: ${Math.max(...affordableProducts.map(p => p.price))}€`);

        console.log('\n📋 PRODUITS AJOUTÉS:');
        affordableProducts.forEach((product, idx) => {
            console.log(`   ${idx + 1}. ${product.name}`);
            console.log(`      💰 ${product.price}€/unité • MOQ: ${product.moq} • 📷 ${product.images.length} photos`);
        });

        console.log('\n💡 CATÉGORIES:');
        const categories = {};
        affordableProducts.forEach(p => {
            categories[p.category] = (categories[p.category] || 0) + 1;
        });
        Object.entries(categories).forEach(([cat, count]) => {
            console.log(`   • ${cat}: ${count} produit(s)`);
        });

        console.log('\n🌟 Vos produits en lot sont maintenant disponibles sur /products !');
        console.log('💼 Parfaits pour revendeurs et achats en gros !');

    } catch (error) {
        console.error('❌ Erreur lors de l\'ajout des produits:', error);
        console.error('📋 Détails:', error.message);
    }
}

// Exécuter l'ajout
addAffordableProducts();

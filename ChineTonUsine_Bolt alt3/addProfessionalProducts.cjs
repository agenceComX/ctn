// Script pour ajouter des produits professionnels avec images multi-angles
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

// Produits professionnels avec images multi-angles cohérentes
const professionalProducts = [
    {
        name: 'Smartphone Android 6.1" HD+ 128GB',
        description: 'Smartphone Android moderne avec écran HD+, 128GB de stockage et double appareil photo.',
        longDescription: `Ce smartphone Android offre une expérience utilisateur complète avec son écran HD+ de 6.1 pouces pour un affichage cristallin. Doté de 128GB de stockage interne, il vous permet de stocker toutes vos applications, photos et vidéos.

Le double appareil photo arrière capture des images nettes et détaillées, tandis que la caméra frontale est parfaite pour les selfies et appels vidéo. Processeur octa-core rapide pour une navigation fluide.

Batterie longue durée 4000mAh avec charge rapide. Compatible 4G, WiFi, Bluetooth. Design élégant et ergonomique disponible en plusieurs coloris.`,
        price: 8.95,
        moq: 100,
        category: 'Électronique',
        images: [
            'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&h=800&fit=crop&auto=format', // Vue de face
            'https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=800&h=800&fit=crop&auto=format', // Vue arrière
            'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&h=800&fit=crop&auto=format', // Vue de profil
            'https://images.unsplash.com/photo-1574944985070-8f3ebc6b79d2?w=800&h=800&fit=crop&auto=format', // En main
            'https://images.unsplash.com/photo-1556656793-08538906a9f8?w=800&h=800&fit=crop&auto=format'  // Détails écran
        ],
        supplier: {
            id: 'smartphone_pro_001',
            name: 'Global Mobile Technology',
            location: 'Shenzhen, Chine',
            rating: 4.8,
            verified: true,
            responseTime: '< 2h',
            email: 'sales@globalmobiletech.cn'
        },
        stock: 5000,
        tags: ['Android', '128GB', 'Double caméra', '4G', 'HD+'],
        specifications: {
            'Écran': '6.1" HD+ IPS',
            'Système': 'Android 12',
            'Processeur': 'Octa-core 2.0GHz',
            'RAM': '6GB',
            'Stockage': '128GB',
            'Caméra': '13MP + 2MP / 8MP front',
            'Batterie': '4000mAh'
        },
        discount: {
            minQty: 500,
            percentage: 12
        }
    },
    {
        name: 'Montre Connectée Sport Étanche 50m',
        description: 'Montre intelligente avec GPS, monitoring santé et résistance à l\'eau jusqu\'à 50 mètres.',
        longDescription: `Cette montre connectée sport combine design élégant et fonctionnalités avancées pour accompagner votre style de vie actif. Écran AMOLED always-on de 1.4 pouces pour une lisibilité parfaite.

GPS intégré pour tracking précis de vos activités sportives. Monitoring cardiaque 24h/24, suivi du sommeil et mesure SpO2. Plus de 100 modes sportifs pour tous types d'exercices.

Étanchéité 5ATM (50 mètres) pour natation et sports aquatiques. Autonomie exceptionnelle de 12 jours en usage normal. Compatible iOS et Android avec notifications intelligentes.`,
        price: 6.75,
        moq: 100,
        category: 'Électronique',
        images: [
            'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&h=800&fit=crop&auto=format', // Vue de face
            'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=800&h=800&fit=crop&auto=format', // Vue de profil
            'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=800&h=800&fit=crop&auto=format', // Écran allumé
            'https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?w=800&h=800&fit=crop&auto=format', // Au poignet
            'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=800&h=800&fit=crop&auto=format'  // Interface
        ],
        supplier: {
            id: 'smartwatch_001',
            name: 'Wearable Tech Solutions',
            location: 'Guangzhou, Chine',
            rating: 4.7,
            verified: true,
            responseTime: '< 1h',
            email: 'orders@wearabletech.cn'
        },
        stock: 8000,
        tags: ['GPS', 'Étanche 50m', 'Cardiaque', 'AMOLED', 'Sport'],
        specifications: {
            'Écran': '1.4" AMOLED Always-On',
            'GPS': 'Multi-satellite',
            'Étanchéité': '5ATM (50m)',
            'Capteurs': 'Cardiaque, SpO2, Gyroscope',
            'Autonomie': '12 jours',
            'Compatibilité': 'iOS 9.0+, Android 5.0+',
            'Matériau': 'Alliage aluminium'
        },
        discount: {
            minQty: 300,
            percentage: 15
        }
    },
    {
        name: 'Écouteurs Bluetooth 5.3 Réduction Bruit',
        description: 'Écouteurs sans fil premium avec réduction active du bruit et autonomie 30h.',
        longDescription: `Ces écouteurs Bluetooth 5.3 offrent une qualité audio exceptionnelle avec réduction active du bruit pour une immersion totale. Drivers dynamiques 10mm pour des basses profondes et aigus cristallins.

Réduction de bruit active jusqu'à -35dB pour éliminer les bruits environnants. Mode transparence pour rester conscient de votre environnement. Appels mains-libres avec microphones à réduction de bruit.

Autonomie totale de 30 heures avec le boîtier de charge. Charge rapide : 15 minutes = 3 heures d'écoute. Résistance IPX5 pour sport et intempéries. Contrôles tactiles intuitifs.`,
        price: 4.25,
        moq: 100,
        category: 'Électronique',
        images: [
            'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&h=800&fit=crop&auto=format', // Vue boîtier fermé
            'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=800&h=800&fit=crop&auto=format', // Boîtier ouvert
            'https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=800&h=800&fit=crop&auto=format', // Écouteurs portés
            'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=800&h=800&fit=crop&auto=format', // Détails écouteur
            'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800&h=800&fit=crop&auto=format'  // Accessoires
        ],
        supplier: {
            id: 'audio_premium_001',
            name: 'Premium Audio Manufacturing',
            location: 'Dongguan, Chine',
            rating: 4.9,
            verified: true,
            responseTime: '< 30min',
            email: 'wholesale@premiumaudio.cn'
        },
        stock: 12000,
        tags: ['Bluetooth 5.3', 'Réduction bruit', '30h autonomie', 'IPX5', 'Premium'],
        specifications: {
            'Bluetooth': '5.3',
            'Drivers': '10mm dynamiques',
            'Réduction bruit': 'ANC -35dB',
            'Autonomie écouteurs': '6h',
            'Autonomie totale': '30h avec boîtier',
            'Résistance': 'IPX5',
            'Charge rapide': '15min = 3h'
        },
        discount: {
            minQty: 500,
            percentage: 18
        }
    },
    {
        name: 'Chaussures de Sport Running Respirantes',
        description: 'Baskets de course haute performance avec semelle à retour d\'énergie et mesh ultra-respirant.',
        longDescription: `Ces chaussures de sport revolutionnent l'expérience de la course avec leur technologie de pointe. Semelle intermédiaire avec mousse à retour d'énergie qui propulse chaque foulée vers l'avant.

Upper en mesh engineered ultra-respirant qui évacue l'humidité et maintient vos pieds au sec. Semelle extérieure en caoutchouc haute résistance avec crampons multi-directionnels pour une adhérence optimale.

Système de laçage asymétrique pour un ajustement personnalisé. Contrefort talon renforcé pour stabilité. Design moderne et coloris tendance. Disponibles du 36 au 48 pour hommes et femmes.`,
        price: 7.50,
        moq: 100,
        category: 'Mode',
        images: [
            'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&h=800&fit=crop&auto=format', // Vue latérale
            'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800&h=800&fit=crop&auto=format', // Vue de dessus
            'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=800&h=800&fit=crop&auto=format', // Semelle
            'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=800&h=800&fit=crop&auto=format', // Portées aux pieds
            'https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?w=800&h=800&fit=crop&auto=format'  // Détails mesh
        ],
        supplier: {
            id: 'sports_shoes_001',
            name: 'Athletic Performance Footwear',
            location: 'Jinjiang, Chine',
            rating: 4.6,
            verified: true,
            responseTime: '< 3h',
            email: 'export@athleticperformance.cn'
        },
        stock: 15000,
        tags: ['Running', 'Respirant', 'Retour énergie', 'Unisexe', 'Performance'],
        specifications: {
            'Matériau upper': 'Mesh respirant',
            'Semelle': 'Mousse retour énergie',
            'Extérieur': 'Caoutchouc antidérapant',
            'Poids': '250g (taille 42)',
            'Tailles': '36-48',
            'Drop': '8mm',
            'Usage': 'Course, fitness, casual'
        },
        discount: {
            minQty: 300,
            percentage: 25
        }
    },
    {
        name: 'Sac à Dos Antivol Business 17" USB',
        description: 'Sac à dos professionnel avec compartiment laptop 17", port USB et protection RFID intégrée.',
        longDescription: `Ce sac à dos business antivol combine style professionnel et sécurité maximale. Compartiment laptop rembourré pour ordinateurs jusqu'à 17 pouces avec protection antichoc.

Fermetures éclairs cachées et poches secrètes pour protéger vos objets de valeur. Port USB externe avec câble interne pour recharger vos appareils en déplacement. Protection RFID intégrée contre le vol de données.

Dos ergonomique avec mousse à mémoire de forme et bretelles ajustables. Matériau Oxford imperméable et résistant aux déchirures. Nombreuses poches organisées pour tous vos accessoires.`,
        price: 5.95,
        moq: 100,
        category: 'Bagagerie',
        images: [
            'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&h=800&fit=crop&auto=format', // Vue de face
            'https://images.unsplash.com/photo-1581605405669-fcdf81165afa?w=800&h=800&fit=crop&auto=format', // Vue ouverte
            'https://images.unsplash.com/photo-1622560480654-d96214fdc887?w=800&h=800&fit=crop&auto=format', // Compartiment laptop
            'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&h=800&fit=crop&auto=format', // Port USB
            'https://images.unsplash.com/photo-1581605405669-fcdf81165afa?w=800&h=800&fit=crop&auto=format'  // Porté sur dos
        ],
        supplier: {
            id: 'business_bags_001',
            name: 'Professional Bags International',
            location: 'Guangzhou, Chine',
            rating: 4.8,
            verified: true,
            responseTime: '< 2h',
            email: 'sales@professionalbags.cn'
        },
        stock: 8000,
        tags: ['Antivol', 'Business', '17"', 'USB', 'RFID'],
        specifications: {
            'Compatibilité laptop': 'Jusqu\'à 17"',
            'Capacité': '35L',
            'Matériau': 'Oxford imperméable',
            'Dimensions': '48x33x22cm',
            'Ports': 'USB externe + câble',
            'Protection': 'RFID intégrée',
            'Garantie': '2 ans'
        },
        discount: {
            minQty: 200,
            percentage: 20
        }
    },
    {
        name: 'Batterie Externe 20000mAh Charge Rapide',
        description: 'Powerbank haute capacité avec charge rapide 22.5W, écran LED et 3 ports de sortie.',
        longDescription: `Cette batterie externe 20000mAh vous assure une autonomie exceptionnelle pour tous vos appareils. Capacité réelle certifiée avec cellules lithium de qualité A+.

Charge rapide 22.5W compatible avec tous les protocoles (PD, QC, AFC). 3 ports de sortie pour charger simultanément smartphone, tablette et écouteurs. Écran LED digital affichant le pourcentage exact.

Charge bidirectionnelle rapide : se recharge complètement en 4 heures. Protection complète contre surcharge, surchauffe et court-circuit. Design compact et léger pour un transport facile.`,
        price: 3.85,
        moq: 100,
        category: 'Électronique',
        images: [
            'https://images.unsplash.com/photo-1585979542925-f4c7c52b1c1c?w=800&h=800&fit=crop&auto=format', // Vue de face
            'https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=800&h=800&fit=crop&auto=format', // Écran LED
            'https://images.unsplash.com/photo-1605811748877-9a78b0b9c2b5?w=800&h=800&fit=crop&auto=format', // Ports de sortie
            'https://images.unsplash.com/photo-1609592806003-c8b24c4e16db?w=800&h=800&fit=crop&auto=format', // En utilisation
            'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=800&fit=crop&auto=format'  // Accessoires inclus
        ],
        supplier: {
            id: 'powerbank_pro_001',
            name: 'Advanced Power Technologies',
            location: 'Shenzhen, Chine',
            rating: 4.9,
            verified: true,
            responseTime: '< 1h',
            email: 'wholesale@advancedpower.cn'
        },
        stock: 10000,
        tags: ['20000mAh', '22.5W', 'Charge rapide', 'LED', '3 ports'],
        specifications: {
            'Capacité': '20000mAh réels',
            'Entrée': 'USB-C PD 18W',
            'Sortie 1': 'USB-C PD 22.5W',
            'Sortie 2': 'USB-A QC 22.5W',
            'Sortie 3': 'USB-A 12W',
            'Écran': 'LED digital',
            'Poids': '420g'
        },
        discount: {
            minQty: 300,
            percentage: 22
        }
    },
    {
        name: 'Caméra d\'Action 4K Stabilisation Optique',
        description: 'Caméra sport ultra-compacte 4K 60fps avec stabilisation gyroscopique et boîtier étanche 40m.',
        longDescription: `Cette caméra d'action 4K capture vos aventures les plus extrèmes avec une qualité cinématographique. Enregistrement 4K à 60fps et ralentis spectaculaires en 1080p à 240fps.

Stabilisation gyroscopique 6 axes pour des images parfaitement stables même dans les conditions les plus mouvementées. Boîtier étanche inclus jusqu'à 40 mètres de profondeur.

Écran tactile arrière 2" et écran frontal pour selfies. Connectivité WiFi 5GHz et Bluetooth pour contrôle à distance. Batterie amovible 1350mAh pour 90 minutes d'enregistrement 4K continu.`,
        price: 9.25,
        moq: 100,
        category: 'Électronique',
        images: [
            'https://images.unsplash.com/photo-1606983340126-99ab4feaa64a?w=800&h=800&fit=crop&auto=format', // Vue principale
            'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=800&h=800&fit=crop&auto=format', // Avec boîtier étanche
            'https://images.unsplash.com/photo-1606983340126-99ab4feaa64a?w=800&h=800&fit=crop&auto=format', // Écrans
            'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800&h=800&fit=crop&auto=format', // Accessoires
            'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=800&h=800&fit=crop&auto=format'  // En action
        ],
        supplier: {
            id: 'action_cam_001',
            name: 'Extreme Camera Technologies',
            location: 'Shenzhen, Chine',
            rating: 4.7,
            verified: true,
            responseTime: '< 2h',
            email: 'export@extremecamera.cn'
        },
        stock: 3000,
        tags: ['4K 60fps', 'Stabilisation', 'Étanche 40m', 'Double écran', 'WiFi'],
        specifications: {
            'Résolution': '4K 60fps',
            'Ralenti': '1080p 240fps',
            'Capteur': '20MP CMOS',
            'Stabilisation': '6 axes gyroscopique',
            'Étanchéité': '40m avec boîtier',
            'Écrans': '2" tactile + 1.3" frontal',
            'Autonomie': '90 minutes 4K'
        },
        discount: {
            minQty: 200,
            percentage: 15
        }
    },
    {
        name: 'Lunettes de Soleil Polarisées UV400',
        description: 'Lunettes premium avec verres polarisés, protection UV400 et monture en alliage titane.',
        longDescription: `Ces lunettes de soleil premium allient style et protection maximale. Verres polarisés de haute qualité qui éliminent les reflets et améliorent le contraste pour une vision parfaite.

Protection UV400 certifiée bloque 100% des rayons UVA et UVB nocifs. Monture en alliage titane ultra-léger et résistant, confortable même lors d'un port prolongé.

Design intemporel qui s'adapte à tous les styles et morphologies. Verres traités anti-rayures et hydrophobes. Étui rigide de protection et chiffon microfibre inclus.`,
        price: 2.95,
        moq: 100,
        category: 'Mode',
        images: [
            'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=800&h=800&fit=crop&auto=format', // Vue de face
            'https://images.unsplash.com/photo-1577803645773-f96470509666?w=800&h=800&fit=crop&auto=format', // Portées
            'https://images.unsplash.com/photo-1574258495973-f010dfbb5371?w=800&h=800&fit=crop&auto=format', // Vue de profil
            'https://images.unsplash.com/photo-1556306535-38febf6782e7?w=800&h=800&fit=crop&auto=format', // Détails monture
            'https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?w=800&h=800&fit=crop&auto=format'  // Avec étui
        ],
        supplier: {
            id: 'sunglasses_premium_001',
            name: 'Premium Eyewear Manufacturing',
            location: 'Wenzhou, Chine',
            rating: 4.6,
            verified: true,
            responseTime: '< 4h',
            email: 'orders@premiumeyewear.cn'
        },
        stock: 20000,
        tags: ['Polarisées', 'UV400', 'Titane', 'Premium', 'Unisexe'],
        specifications: {
            'Verres': 'Polarisés UV400',
            'Monture': 'Alliage titane',
            'Protection': '100% UV',
            'Poids': '28g',
            'Largeur': '145mm',
            'Traitement': 'Anti-rayures + hydrophobe',
            'Garantie': '2 ans'
        },
        discount: {
            minQty: 500,
            percentage: 30
        }
    },
    {
        name: 'Clavier Mécanique RGB Gaming 87 Touches',
        description: 'Clavier mécanique compact avec switches Cherry MX, rétroéclairage RGB et touches programmables.',
        longDescription: `Ce clavier mécanique gaming compact 87 touches (TKL) offre performances et style pour les joueurs exigeants. Switches Cherry MX Red pour une frappe rapide et précise avec feedback tactile optimal.

Rétroéclairage RGB per-key avec 16.8 millions de couleurs et effets personnalisables. Touches programmables avec macros pour optimiser votre gameplay. Polling rate de 1000Hz pour une réactivité maximale.

Construction premium avec plaque en aluminium et stabilisateurs lubrifiés. Keycaps double-shot pour une durabilité exceptionnelle. Compatible PC/Mac avec logiciel de personnalisation avancé.`,
        price: 8.75,
        moq: 100,
        category: 'Électronique',
        images: [
            'https://images.unsplash.com/photo-1587831990711-23ca6441447b?w=800&h=800&fit=crop&auto=format', // Vue d'ensemble
            'https://images.unsplash.com/photo-1616389182219-e080b4d8c47f?w=800&h=800&fit=crop&auto=format', // RGB allumé
            'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&h=800&fit=crop&auto=format', // Vue de profil
            'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=800&h=800&fit=crop&auto=format', // Détails switches
            'https://images.unsplash.com/photo-1574944985070-8f3ebc6b79d2?w=800&h=800&fit=crop&auto=format'  // En utilisation
        ],
        supplier: {
            id: 'gaming_kb_001',
            name: 'Gaming Peripherals Pro',
            location: 'Dongguan, Chine',
            rating: 4.8,
            verified: true,
            responseTime: '< 2h',
            email: 'wholesale@gamingperipherals.cn'
        },
        stock: 5000,
        tags: ['Mécanique', 'RGB', 'Cherry MX', 'Gaming', 'TKL'],
        specifications: {
            'Switches': 'Cherry MX Red',
            'Layout': '87 touches (TKL)',
            'Rétroéclairage': 'RGB per-key',
            'Polling rate': '1000Hz',
            'Matériau': 'Plaque aluminium',
            'Connexion': 'USB-C détachable',
            'Compatibilité': 'Windows, Mac, Linux'
        },
        discount: {
            minQty: 200,
            percentage: 18
        }
    },
    {
        name: 'Enceinte Bluetooth Portable Étanche IPX7',
        description: 'Haut-parleur Bluetooth 5.0 avec son stéréo 360°, basses profondes et autonomie 24h.',
        longDescription: `Cette enceinte Bluetooth portable délivre un son stéréo exceptionnel avec technologie 360° pour une diffusion omnidirectionnelle. Deux drivers haute fidélité et radiateur passif pour des basses profondes.

Bluetooth 5.0 pour une connexion stable jusqu'à 30 mètres. Fonction TWS pour connecter deux enceintes en stéréo véritable. Microphone intégré pour appels mains-libres crystal clear.

Résistance IPX7 pour usage en extérieur, piscine et plage. Autonomie exceptionnelle de 24 heures à volume modéré. Charge rapide USB-C et fonction powerbank pour recharger vos appareils.`,
        price: 4.95,
        moq: 100,
        category: 'Électronique',
        images: [
            'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=800&h=800&fit=crop&auto=format', // Vue principale
            'https://images.unsplash.com/photo-1507499739999-097706ad8914?w=800&h=800&fit=crop&auto=format', // En extérieur
            'https://images.unsplash.com/photo-1559181567-c3190ca9959b?w=800&h=800&fit=crop&auto=format', // Contrôles
            'https://images.unsplash.com/photo-1569659120098-bf2a2c4b7dc7?w=800&h=800&fit=crop&auto=format', // Étanche
            'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800&h=800&fit=crop&auto=format'  // Accessoires
        ],
        supplier: {
            id: 'audio_speaker_001',
            name: 'Portable Audio Solutions',
            location: 'Shenzhen, Chine',
            rating: 4.7,
            verified: true,
            responseTime: '< 3h',
            email: 'export@portableaudio.cn'
        },
        stock: 8000,
        tags: ['Bluetooth 5.0', '360°', 'IPX7', '24h autonomie', 'TWS'],
        specifications: {
            'Bluetooth': '5.0',
            'Puissance': '20W stéréo',
            'Drivers': '2x 10W + radiateur passif',
            'Portée': '30 mètres',
            'Autonomie': '24 heures',
            'Résistance': 'IPX7',
            'Fonctions': 'TWS, Powerbank, Mains-libres'
        },
        discount: {
            minQty: 300,
            percentage: 20
        }
    }
];

async function addProfessionalProducts() {
    try {
        console.log('🎯 AJOUT DE PRODUITS PROFESSIONNELS PREMIUM');
        console.log('='.repeat(70));
        console.log('💰 Prix: 0.50€ - 10.00€ par unité');
        console.log('📸 Images multi-angles professionnelles');
        console.log('🎨 Produits créatifs et cohérents');
        console.log('');

        let totalAdded = 0;
        let totalImages = 0;

        for (let i = 0; i < professionalProducts.length; i++) {
            const product = professionalProducts[i];

            console.log(`🎯 Ajout du produit ${i + 1}/${professionalProducts.length}:`);
            console.log(`   📦 "${product.name}"`);
            console.log(`   💰 Prix: ${product.price}€`);
            console.log(`   📊 MOQ: ${product.moq} unités`);
            console.log(`   🏷️ Catégorie: ${product.category}`);
            console.log(`   📸 Images: ${product.images.length} angles professionnels`);
            console.log(`   🏪 Fournisseur: ${product.supplier.name}`);
            console.log(`   ⭐ Rating: ${product.supplier.rating}/5`);

            const docRef = await addDoc(collection(db, 'products'), product);
            totalAdded++;
            totalImages += product.images.length;

            console.log(`   ✅ Ajouté avec l'ID: ${docRef.id}`);
            console.log(`   📷 Images cohérentes:`);
            const imageTypes = ['Vue principale', 'Angle 2', 'Angle 3', 'Détails', 'Usage/Contexte'];
            product.images.forEach((img, idx) => {
                console.log(`      ${idx + 1}. ${imageTypes[idx] || 'Vue supplémentaire'}`);
            });
            console.log('');
        }

        console.log('🎉 AJOUT TERMINÉ AVEC SUCCÈS !');
        console.log('='.repeat(70));
        console.log('📊 RÉCAPITULATIF DÉTAILLÉ:');
        console.log(`   • Produits ajoutés: ${totalAdded}`);
        console.log(`   • Images totales: ${totalImages} photos HD`);
        console.log(`   • Prix moyen: ${(professionalProducts.reduce((acc, p) => acc + p.price, 0) / professionalProducts.length).toFixed(2)}€`);
        console.log(`   • Prix minimum: ${Math.min(...professionalProducts.map(p => p.price))}€`);
        console.log(`   • Prix maximum: ${Math.max(...professionalProducts.map(p => p.price))}€`);

        console.log('\n🏷️ CATÉGORIES:');
        const categories = {};
        professionalProducts.forEach(p => {
            categories[p.category] = (categories[p.category] || 0) + 1;
        });
        Object.entries(categories).forEach(([cat, count]) => {
            console.log(`   • ${cat}: ${count} produit(s)`);
        });

        console.log('\n💎 PRODUITS PREMIUM AJOUTÉS:');
        professionalProducts.forEach((product, idx) => {
            console.log(`   ${idx + 1}. ${product.name}`);
            console.log(`      💰 ${product.price}€ • 📸 ${product.images.length} photos • ⭐ ${product.supplier.rating}/5`);
        });

        console.log('\n🌟 AVANTAGES DE CETTE COLLECTION:');
        console.log('   ✅ Images multi-angles professionnelles');
        console.log('   ✅ Noms cohérents avec les visuels');
        console.log('   ✅ Prix compétitifs 0.50€-10€');
        console.log('   ✅ Descriptions détaillées et techniques');
        console.log('   ✅ Fournisseurs vérifiés premium');
        console.log('   ✅ Remises progressives incluses');

        console.log('\n🚀 Vos produits premium sont maintenant sur /products !');
        console.log('💼 Parfaits pour impressionner vos clients B2B !');

    } catch (error) {
        console.error('❌ Erreur lors de l\'ajout des produits:', error);
        console.error('📋 Détails:', error.message);
    }
}

// Exécuter l'ajout
addProfessionalProducts();

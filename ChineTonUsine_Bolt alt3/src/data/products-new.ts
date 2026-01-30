import { Product, UserLanguage } from '../types';

// Mock product data - Nouveaux produits variés
export const products: Product[] = [
    {
        id: '1',
        name: {
            fr: 'Smartphone 5G Ultra',
            en: 'Smartphone 5G Ultra',
            es: 'Smartphone 5G Ultra',
            ar: 'هاتف ذكي 5G فائق',
            zh: '5G超级智能手机',
            pt: 'Smartphone 5G Ultra',
            nl: 'Smartphone 5G Ultra'
        },
        category: 'Électronique',
        description: {
            fr: 'Smartphone dernière génération avec écran OLED, processeur haute performance et connectivité 5G.',
            en: 'Latest generation smartphone with OLED screen, high-performance processor and 5G connectivity.',
            es: 'Smartphone de última generación con pantalla OLED, procesador de alto rendimiento y conectividad 5G.',
            ar: 'هاتف ذكي من الجيل الأحدث مع شاشة OLED ومعالج عالي الأداء واتصال 5G.',
            zh: '最新一代智能手机，配备OLED屏幕、高性能处理器和5G连接。',
            pt: 'Smartphone de última geração com tela OLED, processador de alto desempenho e conectividade 5G.',
            nl: 'Nieuwste generatie smartphone met OLED-scherm, krachtige processor en 5G-connectiviteit.'
        },
        images: [
            'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500',
            'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=500',
        ],
        supplier: {
            id: 'supplier-1',
            name: 'Shenzhen Tech Innovation',
            email: 'contact@shenzhentech.com',
            location: 'Shenzhen, Chine'
        },
        moq: 50,
        price: {
            cny: 1200,
            unitCny: 24,
        },
        certifiedCE: true,
        specifications: {
            brand: 'TechPro',
            origin: 'Shenzhen, Chine',
            modelNumber: 'TP-5G-2024',
            application: 'Communication, Multimédia',
            material: 'Aluminium, Verre gorilla'
        }
    },
    {
        id: '2',
        name: {
            fr: 'Drone Caméra 4K Pro',
            en: 'Drone Camera 4K Pro',
            es: 'Drone Cámara 4K Pro',
            ar: 'طائرة بدون طيار كاميرا 4K برو',
            zh: '4K专业摄像无人机',
            pt: 'Drone Câmera 4K Pro',
            nl: 'Drone Camera 4K Pro'
        },
        category: 'Électronique',
        description: {
            fr: 'Drone professionnel avec caméra 4K stabilisée, vol autonome et portée étendue.',
            en: 'Professional drone with stabilized 4K camera, autonomous flight and extended range.',
            es: 'Drone profesional con cámara 4K estabilizada, vuelo autónomo y alcance extendido.',
            ar: 'طائرة بدون طيار احترافية مع كاميرا 4K مثبتة وطيران مستقل ومدى ممتد.',
            zh: '专业无人机，配备稳定的4K摄像头、自主飞行和扩展航程。',
            pt: 'Drone profissional com câmera 4K estabilizada, voo autônomo e alcance estendido.',
            nl: 'Professionele drone met gestabiliseerde 4K-camera, autonome vlucht en uitgebreid bereik.'
        },
        images: [
            'https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=500',
            'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=500',
        ],
        supplier: {
            id: 'supplier-2',
            name: 'DJI Alternatives Co.',
            email: 'sales@djialternatives.com',
            location: 'Guangzhou, Chine'
        },
        moq: 20,
        price: {
            cny: 2500,
            unitCny: 125,
        },
        certifiedCE: true,
        specifications: {
            brand: 'SkyMaster',
            origin: 'Guangzhou, Chine',
            modelNumber: 'SM-4K-2024',
            material: 'Fibre de carbone, Aluminium'
        }
    },
    {
        id: '3',
        name: {
            fr: 'Montre connectée Sport',
            en: 'Sport Smart Watch',
            es: 'Reloj Inteligente Deportivo',
            ar: 'ساعة ذكية رياضية',
            zh: '运动智能手表',
            pt: 'Relógio Inteligente Esportivo',
            nl: 'Sport Smart Watch'
        },
        category: 'Électronique',
        description: {
            fr: 'Montre connectée étanche avec monitoring cardiaque, GPS et écran tactile haute résolution.',
            en: 'Waterproof smartwatch with heart rate monitoring, GPS and high-resolution touchscreen.',
            es: 'Reloj inteligente resistente al agua con monitoreo cardíaco, GPS y pantalla táctil de alta resolución.',
            ar: 'ساعة ذكية مقاومة للماء مع مراقبة معدل ضربات القلب و GPS وشاشة لمسية عالية الدقة.',
            zh: '防水智能手表，配备心率监测、GPS和高分辨率触摸屏。',
            pt: 'Relógio inteligente à prova d\'água com monitoramento cardíaco, GPS e tela sensível ao toque de alta resolução.',
            nl: 'Waterdichte smartwatch met hartslagmonitoring, GPS en high-resolution touchscreen.'
        },
        images: [
            'https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?w=500',
            'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=500',
        ],
        supplier: {
            id: 'supplier-3',
            name: 'Wearable Tech Solutions',
            email: 'info@wearabletech.cn',
            location: 'Dongguan, Chine'
        },
        moq: 100,
        price: {
            cny: 380,
            unitCny: 3.8,
        },
        certifiedCE: true,
        specifications: {
            brand: 'FitTech Pro',
            origin: 'Dongguan, Chine',
            modelNumber: 'FT-SW-2024',
            application: 'Sport, Santé, Lifestyle',
            material: 'Silicone, Aluminium, Verre saphir'
        }
    },
    {
        id: '4',
        name: {
            fr: 'Sac à dos Business Premium',
            en: 'Premium Business Backpack',
            es: 'Mochila Business Premium',
            ar: 'حقيبة ظهر أعمال فاخرة',
            zh: '高端商务背包',
            pt: 'Mochila Business Premium',
            nl: 'Premium Business Rugzak'
        },
        category: 'Bagagerie',
        description: {
            fr: 'Sac à dos professionnel en cuir premium avec compartiment laptop, port USB et design élégant.',
            en: 'Professional backpack in premium leather with laptop compartment, USB port and elegant design.',
            es: 'Mochila profesional en cuero premium con compartimento para laptop, puerto USB y diseño elegante.',
            ar: 'حقيبة ظهر احترافية من الجلد الفاخر مع مقصورة للابتوب ومنفذ USB وتصميم أنيق.',
            zh: '高档皮革专业背包，配备笔记本电脑隔层、USB接口和优雅设计。',
            pt: 'Mochila profissional em couro premium com compartimento para laptop, porta USB e design elegante.',
            nl: 'Professionele rugzak in premium leer met laptopvak, USB-poort en elegant design.'
        },
        images: [
            'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500',
            'https://images.unsplash.com/photo-1581605405669-fcdf81165afa?w=500',
        ],
        supplier: {
            id: 'supplier-4',
            name: 'Leather Craft Masters',
            email: 'orders@leathercraftmasters.com',
            location: 'Wenzhou, Chine'
        },
        moq: 30,
        price: {
            cny: 420,
            unitCny: 14,
        },
        certifiedCE: true,
        specifications: {
            brand: 'ExecStyle',
            origin: 'Wenzhou, Chine',
            modelNumber: 'ES-BP-2024',
            application: 'Business, Voyage, Quotidien',
            material: 'Cuir véritable, Toile renforcée, Fermetures YKK'
        }
    },
    {
        id: '5',
        name: {
            fr: 'Lampe LED Intelligente RGB',
            en: 'Smart RGB LED Lamp',
            es: 'Lámpara LED Inteligente RGB',
            ar: 'مصباح LED ذكي RGB',
            zh: 'RGB智能LED灯',
            pt: 'Lâmpada LED Inteligente RGB',
            nl: 'Slimme RGB LED Lamp'
        },
        category: 'Maison',
        description: {
            fr: 'Lampe LED connectée avec contrôle par app, millions de couleurs et synchronisation musicale.',
            en: 'Connected LED lamp with app control, millions of colors and music synchronization.',
            es: 'Lámpara LED conectada con control por app, millones de colores y sincronización musical.',
            ar: 'مصباح LED متصل مع التحكم عبر التطبيق وملايين الألوان ومزامنة الموسيقى.',
            zh: '联网LED灯，支持应用控制、数百万种颜色和音乐同步。',
            pt: 'Lâmpada LED conectada com controle por app, milhões de cores e sincronização musical.',
            nl: 'Verbonden LED-lamp met app-bediening, miljoenen kleuren en muzieksynchro.'
        },
        images: [
            'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=500',
            'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500',
        ],
        supplier: {
            id: 'supplier-5',
            name: 'Smart Home Innovations',
            email: 'contact@smarthomeinnovations.cn',
            location: 'Zhongshan, Chine'
        },
        moq: 200,
        price: {
            cny: 85,
            unitCny: 0.425,
        },
        certifiedCE: true,
        specifications: {
            brand: 'HomeBright',
            origin: 'Zhongshan, Chine',
            modelNumber: 'HB-RGB-2024',
            application: 'Éclairage domestique, Ambiance, Décoration',
            material: 'Plastique ABS, LED haute qualité'
        }
    },
    {
        id: '6',
        name: {
            fr: 'Chargeur sans fil Rapide',
            en: 'Fast Wireless Charger',
            es: 'Cargador Inalámbrico Rápido',
            ar: 'شاحن لاسلكي سريع',
            zh: '快速无线充电器',
            pt: 'Carregador Sem Fio Rápido',
            nl: 'Snelle Draadloze Oplader'
        },
        category: 'Électronique',
        description: {
            fr: 'Chargeur sans fil ultra-rapide compatible avec tous les appareils Qi, design premium.',
            en: 'Ultra-fast wireless charger compatible with all Qi devices, premium design.',
            es: 'Cargador inalámbrico ultra-rápido compatible con todos los dispositivos Qi, diseño premium.',
            ar: 'شاحن لاسلكي فائق السرعة متوافق مع جميع أجهزة Qi، تصميم فاخر.',
            zh: '超快无线充电器，兼容所有Qi设备，高端设计。',
            pt: 'Carregador sem fio ultra-rápido compatível com todos os dispositivos Qi, design premium.',
            nl: 'Ultra-snelle draadloze oplader compatibel met alle Qi-apparaten, premium design.'
        },
        images: [
            'https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=500',
            'https://images.unsplash.com/photo-1609592862387-a0b8df5b2e43?w=500',
        ],
        supplier: {
            id: 'supplier-6',
            name: 'Power Tech Solutions',
            email: 'sales@powertechsolutions.cn',
            location: 'Shenzhen, Chine'
        },
        moq: 150,
        price: {
            cny: 120,
            unitCny: 0.8,
        },
        certifiedCE: true,
        specifications: {
            brand: 'PowerFast',
            origin: 'Shenzhen, Chine',
            modelNumber: 'PF-WC-2024',
            application: 'Charge smartphone, tablette',
            material: 'Aluminium, Verre trempé'
        }
    },
    {
        id: '7',
        name: {
            fr: 'Enceinte Bluetooth Portable',
            en: 'Portable Bluetooth Speaker',
            es: 'Altavoz Bluetooth Portátil',
            ar: 'مكبر صوت بلوتوث محمول',
            zh: '便携式蓝牙音箱',
            pt: 'Alto-falante Bluetooth Portátil',
            nl: 'Draagbare Bluetooth Speaker'
        },
        category: 'Électronique',
        description: {
            fr: 'Enceinte Bluetooth haute fidélité étanche avec autonomie 24h et basses profondes.',
            en: 'Waterproof high-fidelity Bluetooth speaker with 24h battery life and deep bass.',
            es: 'Altavoz Bluetooth de alta fidelidad resistente al agua con 24h de autonomía y graves profundos.',
            ar: 'مكبر صوت بلوتوث عالي الدقة مقاوم للماء مع بطارية 24 ساعة وصوت جهير عميق.',
            zh: '防水高保真蓝牙音箱，24小时续航，深沉低音。',
            pt: 'Alto-falante Bluetooth de alta fidelidade à prova d\'água com bateria de 24h e graves profundos.',
            nl: 'Waterdichte hi-fi Bluetooth speaker met 24u batterijduur en diepe bassen.'
        },
        images: [
            'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500',
            'https://images.unsplash.com/photo-1590658158-38db900fc2b6?w=500',
        ],
        supplier: {
            id: 'supplier-7',
            name: 'Audio Excellence Ltd',
            email: 'info@audioexcellence.cn',
            location: 'Dongguan, Chine'
        },
        moq: 80,
        price: {
            cny: 280,
            unitCny: 3.5,
        },
        certifiedCE: true,
        specifications: {
            brand: 'SoundMax',
            origin: 'Dongguan, Chine',
            modelNumber: 'SM-BT-2024',
            application: 'Musique, Extérieur, Sport',
            material: 'Fabric résistant, Métal, Caoutchouc étanche'
        }
    }
];

// Helper function to get product by ID
export const getProductById = (id: string): Product | undefined => {
    return products.find(product => product.id === id);
};

// Helper function to get products by category
export const getProductsByCategory = (category: string): Product[] => {
    if (category === 'Toutes') return products;
    return products.filter(product => product.category === category);
};

// Helper function to get available categories
export const getCategories = (): string[] => {
    const categories = [...new Set(products.map(product => product.category))];
    return ['Toutes', ...categories];
};

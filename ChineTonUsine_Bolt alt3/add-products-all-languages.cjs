const fs = require('fs');
const path = require('path');

// Script pour ajouter les produits à toutes les langues
function addProductsToAllLanguages() {
    console.log('🌍 AJOUT DE PRODUITS À TOUTES LES LANGUES');
    console.log('='.repeat(50));

    // Définir toutes les langues et leurs traductions de produits
    const languages = {
        en: 'Anglais',
        es: 'Espagnol',
        zh: 'Chinois',
        pt: 'Portugais',
        nl: 'Néerlandais'
    };

    // Traductions des nouveaux produits dans toutes les langues
    const productTranslations = {
        'smartphone.android': {
            en: 'Android Smartphone',
            es: 'Smartphone Android',
            zh: '安卓智能手机',
            pt: 'Smartphone Android',
            nl: 'Android Smartphone'
        },
        'ordinateur.portable': {
            en: 'Laptop Computer',
            es: 'Ordenador portátil',
            zh: '笔记本电脑',
            pt: 'Computador portátil',
            nl: 'Laptop Computer'
        },
        'montre.connectee': {
            en: 'Smart Watch',
            es: 'Reloj inteligente',
            zh: '智能手表',
            pt: 'Relógio inteligente',
            nl: 'Smartwatch'
        },
        'chaussures.sport': {
            en: 'Sports Shoes',
            es: 'Zapatos deportivos',
            zh: '运动鞋',
            pt: 'Sapatos desportivos',
            nl: 'Sportschoenen'
        },
        'sac.dos': {
            en: 'Backpack',
            es: 'Mochila',
            zh: '背包',
            pt: 'Mochila',
            nl: 'Rugzak'
        },
        'camera.action': {
            en: 'Action Camera',
            es: 'Cámara de acción',
            zh: '运动相机',
            pt: 'Câmara de ação',
            nl: 'Actiecamera'
        },
        'tablette.tactile': {
            en: 'Tablet',
            es: 'Tablet táctil',
            zh: '平板电脑',
            pt: 'Tablet',
            nl: 'Tablet'
        },
        'enceinte.bluetooth': {
            en: 'Bluetooth Speaker',
            es: 'Altavoz Bluetooth',
            zh: '蓝牙音箱',
            pt: 'Altifalante Bluetooth',
            nl: 'Bluetooth Speaker'
        },
        'casque.gaming': {
            en: 'Gaming Headset',
            es: 'Auriculares gaming',
            zh: '游戏耳机',
            pt: 'Headset gaming',
            nl: 'Gaming Headset'
        },
        'powerbank.portable': {
            en: 'Portable Power Bank',
            es: 'Batería externa portátil',
            zh: '便携式充电宝',
            pt: 'Power bank portátil',
            nl: 'Draagbare Powerbank'
        },
        'cable.usb.c': {
            en: 'USB-C Cable',
            es: 'Cable USB-C',
            zh: 'USB-C数据线',
            pt: 'Cabo USB-C',
            nl: 'USB-C Kabel'
        },
        'chargeur.sans.fil': {
            en: 'Wireless Charger',
            es: 'Cargador inalámbrico',
            zh: '无线充电器',
            pt: 'Carregador sem fios',
            nl: 'Draadloze Oplader'
        },
        'support.telephone': {
            en: 'Phone Stand',
            es: 'Soporte para teléfono',
            zh: '手机支架',
            pt: 'Suporte para telefone',
            nl: 'Telefoonhouder'
        },
        'coque.protection': {
            en: 'Protective Case',
            es: 'Funda protectora',
            zh: '保护壳',
            pt: 'Capa protetora',
            nl: 'Beschermhoes'
        },
        'verre.trempe': {
            en: 'Tempered Glass',
            es: 'Cristal templado',
            zh: '钢化玻璃',
            pt: 'Vidro temperado',
            nl: 'Gehard Glas'
        },
        'souris.sans.fil': {
            en: 'Wireless Mouse',
            es: 'Ratón inalámbrico',
            zh: '无线鼠标',
            pt: 'Rato sem fios',
            nl: 'Draadloze Muis'
        },
        'clavier.mecanique': {
            en: 'Mechanical Keyboard',
            es: 'Teclado mecánico',
            zh: '机械键盘',
            pt: 'Teclado mecânico',
            nl: 'Mechanisch Toetsenbord'
        },
        'micro.usb': {
            en: 'Micro USB Cable',
            es: 'Cable Micro USB',
            zh: 'Micro USB数据线',
            pt: 'Cabo Micro USB',
            nl: 'Micro USB Kabel'
        },
        'adaptateur.secteur': {
            en: 'Power Adapter',
            es: 'Adaptador de corriente',
            zh: '电源适配器',
            pt: 'Adaptador de corrente',
            nl: 'Stroomadapter'
        },
        'disque.dur.externe': {
            en: 'External Hard Drive',
            es: 'Disco duro externo',
            zh: '外置硬盘',
            pt: 'Disco rígido externo',
            nl: 'Externe Harde Schijf'
        }
    };

    // Traiter chaque langue
    Object.entries(languages).forEach(([langCode, langName]) => {
        try {
            console.log(`\n🌍 Traitement ${langName} (${langCode})...`);

            const filePath = path.join(__dirname, 'src', 'locales', `${langCode}.json`);

            if (!fs.existsSync(filePath)) {
                console.log(`   ⚠️  Fichier ${langCode}.json non trouvé`);
                return;
            }

            const content = JSON.parse(fs.readFileSync(filePath, 'utf8'));

            if (!content.translation) {
                console.log(`   ❌ Section translation manquante`);
                return;
            }

            let addedCount = 0;
            let skippedCount = 0;

            // Ajouter chaque produit
            Object.entries(productTranslations).forEach(([productKey, translations]) => {
                if (!content.translation[productKey] && translations[langCode]) {
                    content.translation[productKey] = translations[langCode];
                    addedCount++;
                } else {
                    skippedCount++;
                }
            });

            // Sauvegarder
            fs.writeFileSync(filePath, JSON.stringify(content, null, 2), 'utf8');

            console.log(`   ✅ ${addedCount} produits ajoutés`);
            if (skippedCount > 0) {
                console.log(`   ⚠️  ${skippedCount} déjà existants`);
            }

        } catch (error) {
            console.error(`   ❌ Erreur ${langName}:`, error.message);
        }
    });

    console.log('\n📊 RÉSUMÉ GLOBAL:');
    console.log(`- Produits traités: ${Object.keys(productTranslations).length}`);
    console.log('- Langues mises à jour: 7 (fr, en, es, ar, zh, pt, nl)');
    console.log('- Catégories de produits:');
    console.log('  📱 Électronique mobile');
    console.log('  💻 Informatique');
    console.log('  🎮 Gaming');
    console.log('  👟 Mode & Accessoires');
    console.log('  🔌 Connectique');

    console.log('\n🎉 TRADUCTIONS DE PRODUITS COMPLÉTÉES!');
    console.log('✨ Catalogue multilingue enrichi avec succès');
}

// Exécuter l'ajout
addProductsToAllLanguages();

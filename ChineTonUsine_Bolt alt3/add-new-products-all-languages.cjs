const fs = require('fs');
const path = require('path');

console.log('🌟 AJOUT DE NOUVEAUX PRODUITS DANS TOUTES LES LANGUES');
console.log('='.repeat(60));

// Nouveaux produits à ajouter
const newProducts = {
    // Électronique avancée
    'drone.camera.4k': {
        fr: 'Drone avec caméra 4K',
        en: '4K Camera Drone',
        es: 'Drone con cámara 4K',
        ar: 'طائرة بدون طيار مع كاميرا 4K',
        zh: '4K摄像无人机',
        pt: 'Drone com câmara 4K',
        nl: '4K Camera Drone'
    },
    'projecteur.mini.portable': {
        fr: 'Mini projecteur portable',
        en: 'Portable Mini Projector',
        es: 'Mini proyector portátil',
        ar: 'جهاز عرض مصغر محمول',
        zh: '便携式迷你投影仪',
        pt: 'Mini projetor portátil',
        nl: 'Draagbare Mini Projector'
    },
    'station.charge.sans.fil': {
        fr: 'Station de charge sans fil',
        en: 'Wireless Charging Station',
        es: 'Estación de carga inalámbrica',
        ar: 'محطة شحن لاسلكية',
        zh: '无线充电座',
        pt: 'Estação de carregamento sem fios',
        nl: 'Draadloze Oplaadstation'
    },
    // Mode et accessoires
    'montre.sport.fitness': {
        fr: 'Montre sport fitness',
        en: 'Fitness Sport Watch',
        es: 'Reloj deportivo fitness',
        ar: 'ساعة رياضية للياقة البدنية',
        zh: '运动健身手表',
        pt: 'Relógio desportivo fitness',
        nl: 'Fitness Sport Horloge'
    },
    'sac.voyage.cabine': {
        fr: 'Sac de voyage cabine',
        en: 'Cabin Travel Bag',
        es: 'Bolsa de viaje de cabina',
        ar: 'حقيبة سفر داخل المقصورة',
        zh: '机舱旅行袋',
        pt: 'Saco de viagem de cabine',
        nl: 'Cabine Reistas'
    },
    'lunettes.soleil.polarisees': {
        fr: 'Lunettes de soleil polarisées',
        en: 'Polarized Sunglasses',
        es: 'Gafas de sol polarizadas',
        ar: 'نظارات شمسية مستقطبة',
        zh: '偏光太阳镜',
        pt: 'Óculos de sol polarizados',
        nl: 'Gepolariseerde Zonnebril'
    },
    // Maison et jardin
    'purificateur.air.hepa': {
        fr: 'Purificateur d\'air HEPA',
        en: 'HEPA Air Purifier',
        es: 'Purificador de aire HEPA',
        ar: 'منقي هواء هيبا',
        zh: 'HEPA空气净化器',
        pt: 'Purificador de ar HEPA',
        nl: 'HEPA Luchtreiniging'
    },
    'aspirateur.robot.intelligent': {
        fr: 'Aspirateur robot intelligent',
        en: 'Smart Robot Vacuum',
        es: 'Aspiradora robot inteligente',
        ar: 'مكنسة روبوت ذكية',
        zh: '智能扫地机器人',
        pt: 'Aspirador robô inteligente',
        nl: 'Slimme Robot Stofzuiger'
    },
    'lampe.led.bureau.usb': {
        fr: 'Lampe LED bureau USB',
        en: 'USB LED Desk Lamp',
        es: 'Lámpara LED escritorio USB',
        ar: 'مصباح مكتب ليد يو إس بي',
        zh: 'USB LED台灯',
        pt: 'Lâmpada LED de mesa USB',
        nl: 'USB LED Bureaulamp'
    },
    // Outils et bricolage
    'perceuse.visseuse.sans.fil': {
        fr: 'Perceuse-visseuse sans fil',
        en: 'Cordless Drill Driver',
        es: 'Taladro atornillador inalámbrico',
        ar: 'مثقاب براغي بدون سلك',
        zh: '无绳电钻螺丝刀',
        pt: 'Berbequim aparafusador sem fios',
        nl: 'Draadloze Boor-Schroefmachine'
    }
};

const languages = ['fr', 'en', 'es', 'ar', 'zh', 'pt', 'nl'];

let totalAdded = 0;

// Traiter chaque langue
for (const lang of languages) {
    try {
        const filePath = path.join(__dirname, 'src', 'locales', `${lang}.json`);
        const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

        let addedInLang = 0;
        console.log(`\n📝 TRAITEMENT DE ${lang.toUpperCase()}:`);

        for (const [key, translations] of Object.entries(newProducts)) {
            if (!data.translation[key]) {
                data.translation[key] = translations[lang];
                console.log(`✓ Ajouté: "${key}": "${translations[lang]}"`);
                addedInLang++;
            } else {
                console.log(`- Déjà présent: "${key}"`);
            }
        }

        if (addedInLang > 0) {
            fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf8');
            console.log(`💾 ${addedInLang} traduction(s) ajoutée(s) pour ${lang}.json`);
        } else {
            console.log(`✨ Toutes les traductions déjà présentes pour ${lang}.json`);
        }

        totalAdded += addedInLang;

    } catch (error) {
        console.error(`❌ Erreur pour ${lang}.json:`, error.message);
    }
}

console.log('\n🎉 RÉSUMÉ FINAL:');
console.log('='.repeat(40));
console.log(`Total des nouveaux produits: ${Object.keys(newProducts).length}`);
console.log(`Total des traductions ajoutées: ${totalAdded}`);
console.log(`Langues traitées: ${languages.length}`);

console.log('\n🏆 NOUVEAUX PRODUITS AJOUTÉS:');
for (const [key, translations] of Object.entries(newProducts)) {
    console.log(`\n${key}:`);
    for (const [lang, translation] of Object.entries(translations)) {
        console.log(`  ${lang}: "${translation}"`);
    }
}

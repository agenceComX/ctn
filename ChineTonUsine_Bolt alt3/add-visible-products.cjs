const fs = require('fs');
const path = require('path');

console.log('🔧 AJOUT DES TRADUCTIONS POUR LES NOMS DE PRODUITS VISIBLES');
console.log('='.repeat(60));

// Nouveaux produits vus dans la capture d'écran
const visibleProducts = {
    'lunettes.soleil.premium.uv400': {
        fr: 'Lunettes de Soleil Premium UV400',
        en: 'Premium UV400 Sunglasses',
        es: 'Gafas de Sol Premium UV400',
        ar: 'نظارات شمسية بريميوم UV400',
        zh: '高级UV400太阳镜',
        pt: 'Óculos de Sol Premium UV400',
        nl: 'Premium UV400 Zonnebril'
    },
    'montre.connectee.smartwatch.pro.x1': {
        fr: 'Montre Connecte Smartwatch Pro X1',
        en: 'Connected Smartwatch Pro X1',
        es: 'Reloj Conectado Smartwatch Pro X1',
        ar: 'ساعة ذكية برو إكس 1',
        zh: '智能手表Pro X1',
        pt: 'Relógio Conectado Smartwatch Pro X1',
        nl: 'Verbonden Smartwatch Pro X1'
    },
    'powerbank.20000mah.ultra.compact': {
        fr: 'Powerbank 20000mAh Ultra-Compact',
        en: 'Powerbank 20000mAh Ultra-Compact',
        es: 'Powerbank 20000mAh Ultra-Compacto',
        ar: 'باور بنك 20000 مللي أمبير فائق الصغر',
        zh: '20000mAh超紧凑充电宝',
        pt: 'Powerbank 20000mAh Ultra-Compacto',
        nl: 'Powerbank 20000mAh Ultra-Compact'
    },
    'chargeur.sans.fil.rapide.15w': {
        fr: 'Chargeur Sans Fil Rapide 15W',
        en: '15W Fast Wireless Charger',
        es: 'Cargador Inalámbrico Rápido 15W',
        ar: 'شاحن لاسلكي سريع 15 واط',
        zh: '15W快速无线充电器',
        pt: 'Carregador Sem Fio Rápido 15W',
        nl: '15W Snelle Draadloze Oplader'
    },
    'ecouteurs.bluetooth.pro.5.0': {
        fr: 'Écouteurs Bluetooth Pro 5.0',
        en: 'Bluetooth Pro 5.0 Headphones',
        es: 'Auriculares Bluetooth Pro 5.0',
        ar: 'سماعات بلوتوث برو 5.0',
        zh: '蓝牙Pro 5.0耳机',
        pt: 'Auscultadores Bluetooth Pro 5.0',
        nl: 'Bluetooth Pro 5.0 Hoofdtelefoon'
    },
    'housse.telephone.protection.360': {
        fr: 'Housse Téléphone Protection 360°',
        en: '360° Phone Protection Case',
        es: 'Funda Teléfono Protección 360°',
        ar: 'غطاء حماية هاتف 360 درجة',
        zh: '360°手机保护套',
        pt: 'Capa Telefone Proteção 360°',
        nl: '360° Telefoon Beschermhoesje'
    },
    // Traductions supplémentaires pour l'interface
    'quantit': {
        fr: 'quantité',
        en: 'quantity',
        es: 'cantidad',
        ar: 'الكمية',
        zh: '数量',
        pt: 'quantidade',
        nl: 'hoeveelheid'
    },
    'total': {
        fr: 'total',
        en: 'total',
        es: 'total',
        ar: 'المجموع',
        zh: '总计',
        pt: 'total',
        nl: 'totaal'
    },
    'ajouter.au.devis': {
        fr: 'Ajouter au devis',
        en: 'Add to quote',
        es: 'Agregar al presupuesto',
        ar: 'إضافة للعرض',
        zh: '添加到报价',
        pt: 'Adicionar ao orçamento',
        nl: 'Toevoegen aan offerte'
    },
    'contacter': {
        fr: 'contacter',
        en: 'contact',
        es: 'contactar',
        ar: 'اتصل',
        zh: '联系',
        pt: 'contactar',
        nl: 'contact'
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

        for (const [key, translations] of Object.entries(visibleProducts)) {
            if (translations[lang] && !data.translation[key]) {
                data.translation[key] = translations[lang];
                console.log(`✓ Ajouté: "${key}": "${translations[lang]}"`);
                addedInLang++;
            } else if (data.translation[key]) {
                console.log(`- Déjà présent: "${key}": "${data.translation[key]}"`);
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

console.log('\n🎉 RÉSUMÉ:');
console.log('='.repeat(30));
console.log(`Total des traductions ajoutées: ${totalAdded}`);
console.log(`Langues traitées: ${languages.length}`);

console.log('\n✅ TRADUCTIONS DES NOMS DE PRODUITS VISIBLES TERMINÉES!');

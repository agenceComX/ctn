const fs = require('fs');
const path = require('path');

console.log('🔧 AJOUT DES TRADUCTIONS MANQUANTES');
console.log('='.repeat(50));

// Traductions manquantes identifiées
const missingTranslations = {
    'ecouteurs.bluetooth': {
        en: 'Bluetooth Headphones',
        es: 'Auriculares Bluetooth',
        zh: '蓝牙耳机',
        pt: 'Auscultadores Bluetooth',
        nl: 'Bluetooth Hoofdtelefoon'
    },
    'perceuse.electrique': {
        en: '18V Electric Drill',
        es: 'Taladro eléctrico 18V',
        zh: '18V电钻',
        pt: 'Berbequim elétrico 18V',
        nl: '18V Elektrische Boor'
    },
    'creme.hydratante': {
        en: 'Anti-aging Moisturizing Cream',
        es: 'Crema hidratante anti-edad',
        zh: '抗衰老保湿霜',
        pt: 'Creme hidratante anti-idade',
        nl: 'Anti-aging Vochtinbrengende Crème'
    },
    'serum.vitamine': {
        en: 'Vitamin C Serum',
        es: 'Suero de vitamina C',
        zh: '维生素C精华液',
        pt: 'Soro de vitamina C',
        nl: 'Vitamine C Serum'
    },
    'livraison.urgente': {
        en: 'Urgent delivery requested',
        es: 'Entrega urgente solicitada',
        zh: '请求紧急配送',
        pt: 'Entrega urgente solicitada',
        nl: 'Spoedlevering gevraagd'
    },
    'formats.ip.supportes': {
        en: 'Supported IP formats',
        es: 'Formatos IP soportados',
        ar: 'تنسيقات IP المدعومة',
        zh: '支持的IP格式',
        pt: 'Formatos IP suportados',
        nl: 'Ondersteunde IP-formaten'
    }
};

const languages = ['en', 'es', 'ar', 'zh', 'pt', 'nl'];
let totalAdded = 0;

// Traiter chaque langue
for (const lang of languages) {
    try {
        const filePath = path.join(__dirname, 'src', 'locales', `${lang}.json`);
        const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

        let addedInLang = 0;
        console.log(`\n📝 TRAITEMENT DE ${lang.toUpperCase()}:`);

        for (const [key, translations] of Object.entries(missingTranslations)) {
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

if (totalAdded > 0) {
    console.log('\n🏆 TRADUCTIONS AJOUTÉES:');
    for (const [key, translations] of Object.entries(missingTranslations)) {
        console.log(`\n${key}:`);
        for (const [lang, translation] of Object.entries(translations)) {
            console.log(`  ${lang}: "${translation}"`);
        }
    }
}

console.log('\n✅ SYNCHRONISATION DES TRADUCTIONS TERMINÉE!');

const fs = require('fs');
const path = require('path');

console.log('🔧 RÉPARATION DES TRADUCTIONS MANQUANTES');
console.log('='.repeat(50));

// Traductions manquantes identifiées
const missingTranslations = {
    'lunettes.soleil.premium.uv400': {
        fr: 'Lunettes de Soleil Premium UV400',
        en: 'Premium UV400 Sunglasses',
        nl: 'Premium UV400 Zonnebril'
    },
    'montre.connectee.smartwatch.pro.x1': {
        fr: 'Montre Connecte Smartwatch Pro X1',
        en: 'Connected Smartwatch Pro X1',
        nl: 'Verbonden Smartwatch Pro X1'
    },
    'powerbank.20000mah.ultra.compact': {
        fr: 'Powerbank 20000mAh Ultra-Compact',
        en: 'Powerbank 20000mAh Ultra-Compact',
        nl: 'Powerbank 20000mAh Ultra-Compact'
    },
    'chargeur.sans.fil.rapide.15w': {
        fr: 'Chargeur Sans Fil Rapide 15W',
        en: '15W Fast Wireless Charger',
        nl: '15W Snelle Draadloze Oplader'
    },
    'ecouteurs.bluetooth.pro.5.0': {
        fr: 'Écouteurs Bluetooth Pro 5.0',
        en: 'Bluetooth Pro 5.0 Headphones',
        nl: 'Bluetooth Pro 5.0 Hoofdtelefoon'
    },
    'housse.telephone.protection.360': {
        fr: 'Housse Téléphone Protection 360°',
        en: '360° Phone Protection Case',
        nl: '360° Telefoon Beschermhoesje'
    }
};

const languages = ['fr', 'en', 'nl'];
let totalAdded = 0;

// Traiter chaque langue
for (const lang of languages) {
    try {
        const filePath = path.join(__dirname, 'src', 'locales', `${lang}.json`);
        const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

        let addedInLang = 0;
        console.log(`\n📝 RÉPARATION DE ${lang.toUpperCase()}:`);

        for (const [key, translations] of Object.entries(missingTranslations)) {
            if (translations[lang]) {
                // Forcer l'ajout même si la clé existe déjà
                const oldValue = data.translation[key];
                data.translation[key] = translations[lang];

                if (oldValue !== translations[lang]) {
                    console.log(`✓ Mis à jour: "${key}"`);
                    console.log(`  Ancien: "${oldValue || 'MANQUANT'}"`);
                    console.log(`  Nouveau: "${translations[lang]}"`);
                    addedInLang++;
                }
            }
        }

        if (addedInLang > 0) {
            fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf8');
            console.log(`💾 ${addedInLang} traduction(s) réparée(s) pour ${lang}.json`);
        } else {
            console.log(`✨ Toutes les traductions sont correctes pour ${lang}.json`);
        }

        totalAdded += addedInLang;

    } catch (error) {
        console.error(`❌ Erreur pour ${lang}.json:`, error.message);
    }
}

console.log('\n🎉 RÉSUMÉ DE LA RÉPARATION:');
console.log('='.repeat(40));
console.log(`Total des traductions réparées: ${totalAdded}`);
console.log(`Langues traitées: ${languages.length}`);

console.log('\n✅ RÉPARATION TERMINÉE!');
console.log('Les noms de produits devraient maintenant se traduire correctement.');

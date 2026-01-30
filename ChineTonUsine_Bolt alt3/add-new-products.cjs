const fs = require('fs');
const path = require('path');

// Script pour ajouter les nouveaux produits aux traductions
function addNewProductTranslations() {
    console.log('🛍️ AJOUT DE NOUVEAUX PRODUITS - TRADUCTIONS');
    console.log('='.repeat(50));

    const languages = {
        ar: { path: path.join(__dirname, 'src', 'locales', 'ar.json'), name: 'Arabe' },
        fr: { path: path.join(__dirname, 'src', 'locales', 'fr.json'), name: 'Français' }
    };

    // Nouveaux produits à ajouter
    const newProducts = {
        'smartphone.android': {
            fr: 'Smartphone Android',
            ar: 'هاتف ذكي أندرويد'
        },
        'ordinateur.portable': {
            fr: 'Ordinateur portable',
            ar: 'حاسوب محمول'
        },
        'montre.connectee': {
            fr: 'Montre connectée',
            ar: 'ساعة ذكية'
        },
        'chaussures.sport': {
            fr: 'Chaussures de sport',
            ar: 'أحذية رياضية'
        },
        'sac.dos': {
            fr: 'Sac à dos',
            ar: 'حقيبة ظهر'
        },
        'camera.action': {
            fr: 'Caméra d\'action',
            ar: 'كاميرا الأكشن'
        },
        'tablette.tactile': {
            fr: 'Tablette tactile',
            ar: 'جهاز لوحي'
        },
        'enceinte.bluetooth': {
            fr: 'Enceinte Bluetooth',
            ar: 'مكبر صوت بلوتوث'
        },
        'casque.gaming': {
            fr: 'Casque gaming',
            ar: 'سماعة ألعاب'
        },
        'powerbank.portable': {
            fr: 'Batterie externe portable',
            ar: 'بطارية محمولة خارجية'
        },
        'cable.usb.c': {
            fr: 'Câble USB-C',
            ar: 'كابل يو إس بي سي'
        },
        'chargeur.sans.fil': {
            fr: 'Chargeur sans fil',
            ar: 'شاحن لاسلكي'
        },
        'support.telephone': {
            fr: 'Support téléphone',
            ar: 'حامل هاتف'
        },
        'coque.protection': {
            fr: 'Coque de protection',
            ar: 'غطاء واقي'
        },
        'verre.trempe': {
            fr: 'Verre trempé',
            ar: 'زجاج مقسى'
        },
        // Ajout de quelques produits supplémentaires
        'souris.sans.fil': {
            fr: 'Souris sans fil',
            ar: 'فأرة لاسلكية'
        },
        'clavier.mecanique': {
            fr: 'Clavier mécanique',
            ar: 'لوحة مفاتيح ميكانيكية'
        },
        'micro.usb': {
            fr: 'Câble Micro USB',
            ar: 'كابل مايكرو يو إس بي'
        },
        'adaptateur.secteur': {
            fr: 'Adaptateur secteur',
            ar: 'محول كهربائي'
        },
        'disque.dur.externe': {
            fr: 'Disque dur externe',
            ar: 'قرص صلب خارجي'
        }
    };

    // Traiter chaque langue
    Object.entries(languages).forEach(([langCode, langInfo]) => {
        try {
            console.log(`\n🌍 Traitement de ${langInfo.name} (${langCode})...`);

            // Lire le fichier existant
            const content = JSON.parse(fs.readFileSync(langInfo.path, 'utf8'));

            if (!content.translation) {
                console.log(`❌ Section translation manquante dans ${langCode}.json`);
                return;
            }

            let addedCount = 0;
            let skippedCount = 0;

            // Ajouter les nouveaux produits
            Object.entries(newProducts).forEach(([key, translations]) => {
                if (!content.translation[key]) {
                    content.translation[key] = translations[langCode];
                    addedCount++;
                } else {
                    skippedCount++;
                }
            });

            // Sauvegarder le fichier
            fs.writeFileSync(langInfo.path, JSON.stringify(content, null, 2), 'utf8');

            console.log(`   ✅ ${addedCount} nouveaux produits ajoutés`);
            if (skippedCount > 0) {
                console.log(`   ⚠️  ${skippedCount} produits déjà existants (ignorés)`);
            }

        } catch (error) {
            console.error(`❌ Erreur pour ${langInfo.name}:`, error.message);
        }
    });

    console.log('\n📊 RÉCAPITULATIF:');
    console.log(`- Total des nouveaux produits: ${Object.keys(newProducts).length}`);
    console.log('- Catégories couvertes:');
    console.log('  • Électronique (smartphone, tablette, ordinateur)');
    console.log('  • Accessoires tech (écouteurs, chargeurs, câbles)');
    console.log('  • Mode & Sport (chaussures, sac à dos)');
    console.log('  • Gaming (casque, souris, clavier)');
    console.log('  • Stockage (disque dur, batterie externe)');

    console.log('\n🎯 TRADUCTIONS AJOUTÉES AVEC SUCCÈS!');
    console.log('✨ Votre catalogue de produits est maintenant plus riche');

    return newProducts;
}

// Exécuter l'ajout
addNewProductTranslations();

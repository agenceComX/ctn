const fs = require('fs');
const path = require('path');

// Script de correction des traductions arabes
function fixArabicTranslations() {
    console.log('🔧 CORRECTION DES TRADUCTIONS ARABES');
    console.log('='.repeat(50));

    const arPath = path.join(__dirname, 'src', 'locales', 'ar.json');

    try {
        // Lire le fichier arabe
        const arContent = JSON.parse(fs.readFileSync(arPath, 'utf8'));

        // 1. Déplacer toutes les clés en dehors de translation vers translation
        console.log('🔄 Déplacement des clés mal placées...');
        const outsideKeys = Object.keys(arContent).filter(key => key !== 'translation');
        let movedCount = 0;

        if (!arContent.translation) {
            arContent.translation = {};
        }

        outsideKeys.forEach(key => {
            if (!arContent.translation[key]) {
                arContent.translation[key] = arContent[key];
                delete arContent[key];
                movedCount++;
            }
        });

        console.log(`✅ ${movedCount} clés déplacées vers la section translation`);

        // 2. Corriger les traductions non-arabes les plus importantes
        console.log('🌐 Correction des traductions non-arabes importantes...');

        const corrections = {
            'emailPlaceholder': 'your@email.com', // Garder en anglais (standard)
            'passwordPlaceholder': '••••••••', // Garder les symboles
            'Erreur lors de la sauvegarde du conteneur': 'خطأ أثناء حفظ الحاوية',
            'Erreur lors de la suppression du conteneur': 'خطأ أثناء حذف الحاوية',
            'accs.refus': 'تم رفض الوصول',
            'activit.rcente': 'النشاط الحديث',
            'alertes.de.scurit': 'تنبيهات الأمان',
            'annule': 'ملغي',
            'approuv': 'موافق عليه',
            'approuver': 'موافقة',
            'approuvs': 'موافق عليها',
            'aprs.checs.de.connexion': 'بعد فشل تسجيل الدخول',
            'aprs.cration': 'بعد الإنشاء',
            'attention': 'انتباه',
            'au.moins.un.caractre.spcial': 'حرف خاص واحد على الأقل',
            'au.moins.un.chiffre': 'رقم واحد على الأقل',
            'au.moins.une.lettre.majuscule': 'حرف كبير واحد على الأقل',
            'aucune.alerte': 'لا توجد تنبيهات',
            'autre': 'آخر',
            'avant.verrouillage.du.compte': 'قبل قفل الحساب',
            'avertissements': 'تحذيرات',
            'avis': 'آراء',
            'capacit': 'السعة',
            'capacit.totale': 'السعة الإجمالية',
            'captcha.activ': 'تم تفعيل الكابتشا',
            'certificat': 'شهادة',
            'chiffres.requis': 'الأرقام مطلوبة',
            'commande': 'طلب',
            'commandes': 'طلبات',
            'compte.client.test': 'حساب عميل تجريبي',
            'compte.fournisseur.test': 'حساب مورد تجريبي',
            'compte.par.dfaut': 'الحساب الافتراضي',
            'compte.personnalis': 'حساب مخصص',
            'comptes.test': 'حسابات تجريبية',
            'confirme': 'مؤكد',
            'confirmer.la.suppression': 'تأكيد الحذف',
            'confirmer.le.mot.de.passe': 'تأكيد كلمة المرور',
            'connexion.admin.rapide': 'دخول سريع للمدير',
            'connexions': 'اتصالات',
            'connexions.scurises': 'اتصالات آمنة',
            'containers.title': 'عنوان الحاويات',
            'contrat': 'عقد',
            'cration.de.compte.admin': 'إنشاء حساب مدير',
            'crer.comptes.essentiels': 'إنشاء الحسابات الأساسية',
            'crer.un.nouvel.utilisateur': 'إنشاء مستخدم جديد',
            'crer.un.utilisateur': 'إنشاء مستخدم',
            'crer.une.sauvegarde': 'إنشاء نسخة احتياطية',
            'crer.utilisateur': 'إنشاء مستخدم',
            'crer.utilisateur.test': 'إنشاء مستخدم تجريبي',
            'critique': 'بالغ الأهمية',
            'critiques': 'بالغة الأهمية',
            'date': 'التاريخ',
            'date.de.dpart.estime': 'تاريخ المغادرة المقدر',
            'dernire.mise.jour': 'آخر تحديث',
            'dernire.sauvegarde': 'آخر نسخة احتياطية',
            'description.du.site': 'وصف الموقع',
            'devise.par.dfaut': 'العملة الافتراضية',
            'dpart.estim': 'المغادرة المقدرة',
            'en.attente': 'في الانتظار',
            'english': 'الإنجليزية',
            'enregistrements': 'السجلات',
            'entreprise': 'شركة',
            'erreur.de.configuration': 'خطأ في التكوين',
            'erreurs': 'أخطاء',
            'espaol': 'الإسبانية',
            'ex.jean.dupont': 'مثال: أحمد محمد',
            'expdie': 'تم الشحن',
            'expdies': 'تم شحنها',
            'exporter': 'تصدير',
            'facture': 'فاتورة',
            'faible': 'منخفض',
            'ferm': 'مغلق',
            'ferms': 'مغلقة',
            'franais': 'الفرنسية'
        };

        let correctionCount = 0;
        Object.entries(corrections).forEach(([key, value]) => {
            if (arContent.translation[key]) {
                arContent.translation[key] = value;
                correctionCount++;
            }
        });

        console.log(`✅ ${correctionCount} traductions corrigées`);

        // 3. Supprimer les doublons en gardant la première occurrence
        console.log('🔄 Suppression des doublons...');
        const seenValues = new Map();
        const toRemove = [];

        Object.entries(arContent.translation).forEach(([key, value]) => {
            if (seenValues.has(value)) {
                // Garder la clé la plus courte/simple
                const existingKey = seenValues.get(value);
                if (key.length < existingKey.length || key.split('.').length < existingKey.split('.').length) {
                    toRemove.push(existingKey);
                    seenValues.set(value, key);
                } else {
                    toRemove.push(key);
                }
            } else {
                seenValues.set(value, key);
            }
        });

        toRemove.forEach(key => {
            delete arContent.translation[key];
        });

        console.log(`✅ ${toRemove.length} doublons supprimés`);

        // 4. Sauvegarder le fichier corrigé
        const correctedContent = {
            translation: arContent.translation
        };

        fs.writeFileSync(arPath, JSON.stringify(correctedContent, null, 2), 'utf8');

        console.log('\n📊 RÉSULTATS DE LA CORRECTION:');
        console.log(`- Clés déplacées: ${movedCount}`);
        console.log(`- Traductions corrigées: ${correctionCount}`);
        console.log(`- Doublons supprimés: ${toRemove.length}`);
        console.log(`- Total final des clés: ${Object.keys(correctedContent.translation).length}`);

        console.log('\n✅ Fichier arabe corrigé avec succès!');

    } catch (error) {
        console.error('❌ Erreur lors de la correction:', error.message);
    }
}

// Exécuter la correction
fixArabicTranslations();

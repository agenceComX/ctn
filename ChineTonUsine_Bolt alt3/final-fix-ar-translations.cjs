const fs = require('fs');
const path = require('path');

// Script de correction finale des traductions arabes
function finalFixArabicTranslations() {
    console.log('🔧 CORRECTION FINALE DES TRADUCTIONS ARABES');
    console.log('='.repeat(50));

    const arPath = path.join(__dirname, 'src', 'locales', 'ar.json');

    try {
        const arContent = JSON.parse(fs.readFileSync(arPath, 'utf8'));

        // Corrections pour les traductions restantes non-arabes
        const finalCorrections = {
            'gestion.de.la.base.de.donnes': 'إدارة قاعدة البيانات',
            'gestion.des.documents': 'إدارة المستندات',
            'influenceur': 'مؤثر',
            'informations': 'معلومات',
            'inscriptions.ouvertes': 'التسجيل مفتوح',
            'ip.suspectes': 'عناوين IP مشبوهة',
            'itinraire': 'المسار',
            'langue.par.dfaut': 'اللغة الافتراضية',
            'lieu.de.dpart': 'مكان المغادرة',
            'liste.des.conteneurs': 'قائمة الحاويات',
            'livre': 'تم التسليم',
            'livres': 'تم تسليمها',
            'majuscules.requises': 'الأحرف الكبيرة مطلوبة',
            'marquer.comme.lu': 'تعليم كمقروء',
            'message': 'رسالة',
            'mettre.jour': 'تحديث',
            'minimum.6.caractres': 'الحد الأدنى 6 أحرف',
            'minimum.8.caractres': 'الحد الأدنى 8 أحرف',
            'mode.maintenance': 'وضع الصيانة',
            'modration': 'الإشراف',
            'montant': 'المبلغ',
            'mot.de.passe.admin': 'كلمة مرور المدير',
            'moyenne': 'متوسط',
            'nom.complet': 'الاسم الكامل',
            'nom.de.l': 'اسم الـ',
            'nom.de.l.administrateur': 'اسم المدير',
            'nom.du.conteneur': 'اسم الحاوية',
            'nom.du.fichier': 'اسم الملف',
            'nom.du.site': 'اسم الموقع',
            'nom.prnom': 'الاسم واللقب',
            'non.lues': 'غير مقروءة',
            'non.lues.seulement': 'غير المقروءة فقط',
            'notifications.email': 'إشعارات البريد الإلكتروني',
            'notifications.en.temps.rel': 'إشعارات فورية',
            'notifications.sms': 'إشعارات الرسائل النصية',
            'nouveau': 'جديد',
            'nouveau.conteneur': 'حاوية جديدة',
            'nouveau.fournisseur': 'مورد جديد',
            'panel.de.test.admin': 'لوحة اختبار المدير',
            'paramtres.de.la.plateforme': 'إعدادات المنصة',
            'politiques.de.mots.de.passe': 'سياسات كلمة المرور',
            'priorit.leve': 'أولوية عالية',
            'prochaine.sauvegarde': 'النسخة الاحتياطية التالية',
            'produit': 'منتج',
            'protection.contre.les.attaques': 'الحماية من الهجمات',
            'protection.force.brute': 'حماية القوة الغاشمة',
            'public': 'عام',
            'publics': 'عامة',
            'purge.complte': 'تطهير كامل',
            'purger.tous.les.utilisateurs': 'حذف جميع المستخدمين',
            'rapide': 'سريع',
            'rapport': 'تقرير',
            'rechercher.dans.les.alertes': 'البحث في التنبيهات',
            'rechercher.par.numro.client.ou.fournisseur': 'البحث برقم العميل أو المورد',
            'recommand': 'مُوصى به',
            'recommandations.de.scurit': 'توصيات الأمان',
            'rejet': 'رفض',
            'rejeter': 'رفض',
            'rejets': 'رفوضات',
            'revenus': 'الإيرادات',
            'revenus.totaux': 'الإيرادات الإجمالية',
            'rinitialisation.complte': 'إعادة تعيين كاملة',
            'sauvegardes': 'نسخ احتياطية',
            'se.connecter.comme.admin': 'تسجيل دخول كمدير',
            'se.dconnecter': 'تسجيل الخروج',
            'serveur.en.ligne': 'الخادم متصل',
            'sessions.actives': 'الجلسات النشطة',
            'sessions.administrateur': 'جلسات المدير',
            'statut.du.serveur': 'حالة الخادم',
            'succs': 'نجح',
            'supprimer.tous': 'حذف الكل',
            'suspendu': 'معلق',
            'suspendus': 'معلقة',
            'symboles.requis': 'الرموز مطلوبة',
            'synchronisation.firebase': 'مزامنة Firebase',
            'systme.complet': 'النظام الكامل',
            'table': 'جدول',
            'tables': 'جداول',
            'taille': 'الحجم',
            'taille.totale': 'الحجم الإجمالي',
            'tentatives.bloques': 'المحاولات المحجوبة',
            'tentatives.de.connexion.maximum': 'الحد الأقصى لمحاولات تسجيل الدخول',
            'tests.de.dbogage.firebase': 'اختبارات تصحيح أخطاء Firebase',
            'tlchargements': 'التحميلات',
            'tlcharger': 'تحميل',
            'tlcharger.les.identifiants': 'تحميل المعرفات',
            'tlcharger.un.document': 'تحميل مستند',
            'top.fournisseurs': 'أفضل الموردين',
            'total.utilisateurs': 'إجمالي المستخدمين',
            'tous.les.statuts': 'جميع الحالات',
            'tous.les.types': 'جميع الأنواع',
            'tout.marquer.comme.lu': 'تعليم الكل كمقروء',
            'toutes.priorits': 'جميع الأولويات',
            'type': 'نوع',
            'types.de.fichiers.autoriss': 'أنواع الملفات المسموحة',
            'uptime': 'وقت التشغيل',
            'userexamplecom': 'user@example.com',
            'utilisateurexemplecom': 'utilisateur@exemple.com',
            'utilisateurs.actifs': 'المستخدمون النشطون',
            'utilisateurs.essentiels': 'المستخدمون الأساسيون',
            'vrification': 'التحقق'
        };

        let correctionCount = 0;
        Object.entries(finalCorrections).forEach(([key, value]) => {
            if (arContent.translation[key]) {
                arContent.translation[key] = value;
                correctionCount++;
            }
        });

        // Sauvegarder
        fs.writeFileSync(arPath, JSON.stringify(arContent, null, 2), 'utf8');

        console.log(`✅ ${correctionCount} traductions finales corrigées`);
        console.log('✅ Toutes les corrections appliquées avec succès!');

    } catch (error) {
        console.error('❌ Erreur lors de la correction finale:', error.message);
    }
}

// Exécuter la correction finale
finalFixArabicTranslations();

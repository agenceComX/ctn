const fs = require('fs');
const path = require('path');

// Clés importantes manquantes identifiées
const missingKeys = {
    // Navigation et interface
    'nav.back': {
        fr: 'Retour',
        en: 'Back',
        es: 'Volver',
        zh: '返回',
        ar: 'العودة',
        pt: 'Voltar',
        nl: 'Terug'
    },
    'search.button': {
        fr: 'Rechercher',
        en: 'Search',
        es: 'Buscar',
        zh: '搜索',
        ar: 'بحث',
        pt: 'Pesquisar',
        nl: 'Zoeken'
    },
    'cancel': {
        fr: 'Annuler',
        en: 'Cancel',
        es: 'Cancelar',
        zh: '取消',
        ar: 'إلغاء',
        pt: 'Cancelar',
        nl: 'Annuleren'
    },
    'save': {
        fr: 'Enregistrer',
        en: 'Save',
        es: 'Guardar',
        zh: '保存',
        ar: 'حفظ',
        pt: 'Salvar',
        nl: 'Opslaan'
    },
    'edit': {
        fr: 'Modifier',
        en: 'Edit',
        es: 'Editar',
        zh: '编辑',
        ar: 'تحرير',
        pt: 'Editar',
        nl: 'Bewerken'
    },
    'delete': {
        fr: 'Supprimer',
        en: 'Delete',
        es: 'Eliminar',
        zh: '删除',
        ar: 'حذف',
        pt: 'Excluir',
        nl: 'Verwijderen'
    },
    'loading': {
        fr: 'Chargement...',
        en: 'Loading...',
        es: 'Cargando...',
        zh: '加载中...',
        ar: 'جاري التحميل...',
        pt: 'Carregando...',
        nl: 'Laden...'
    },
    'error': {
        fr: 'Erreur',
        en: 'Error',
        es: 'Error',
        zh: '错误',
        ar: 'خطأ',
        pt: 'Erro',
        nl: 'Fout'
    },
    'success': {
        fr: 'Succès',
        en: 'Success',
        es: 'Éxito',
        zh: '成功',
        ar: 'نجح',
        pt: 'Sucesso',
        nl: 'Succesvol'
    },
    // Formulaires et actions
    'send': {
        fr: 'Envoyer',
        en: 'Send',
        es: 'Enviar',
        zh: '发送',
        ar: 'إرسال',
        pt: 'Enviar',
        nl: 'Verzenden'
    },
    'close': {
        fr: 'Fermer',
        en: 'Close',
        es: 'Cerrar',
        zh: '关闭',
        ar: 'إغلاق',
        pt: 'Fechar',
        nl: 'Sluiten'
    },
    'confirm': {
        fr: 'Confirmer',
        en: 'Confirm',
        es: 'Confirmar',
        zh: '确认',
        ar: 'تأكيد',
        pt: 'Confirmar',
        nl: 'Bevestigen'
    },
    // Spécifiques aux documents
    'documents': {
        fr: 'Documents',
        en: 'Documents',
        es: 'Documentos',
        zh: '文档',
        ar: 'المستندات',
        pt: 'Documentos',
        nl: 'Documenten'
    }
};

// Fonction pour ajouter les clés manquantes à un fichier de langue
const addMissingKeysToLanguage = (lang) => {
    const filePath = path.join(__dirname, 'src', 'locales', `${lang}.json`);

    try {
        const content = fs.readFileSync(filePath, 'utf8');
        const translations = JSON.parse(content);

        let updated = false;

        // Ajouter les clés manquantes
        Object.entries(missingKeys).forEach(([key, values]) => {
            if (!translations.translation[key] && values[lang]) {
                translations.translation[key] = values[lang];
                updated = true;
                console.log(`✅ Ajouté "${key}": "${values[lang]}" en ${lang.toUpperCase()}`);
            }
        });

        if (updated) {
            // Réécrire le fichier avec les nouvelles clés
            fs.writeFileSync(filePath, JSON.stringify(translations, null, 2), 'utf8');
            console.log(`📝 Fichier ${lang}.json mis à jour`);
        } else {
            console.log(`ℹ️  Aucune mise à jour nécessaire pour ${lang}.json`);
        }

    } catch (error) {
        console.error(`❌ Erreur lors de la mise à jour de ${lang}.json:`, error.message);
    }
};

console.log('🔧 Ajout des clés de traduction manquantes importantes...\n');

// Mettre à jour tous les fichiers de langue
const languages = ['fr', 'en', 'es', 'zh', 'ar', 'pt', 'nl'];
languages.forEach(lang => {
    console.log(`\n📁 Traitement de ${lang}.json:`);
    addMissingKeysToLanguage(lang);
});

console.log('\n✨ Mise à jour des traductions terminée!');

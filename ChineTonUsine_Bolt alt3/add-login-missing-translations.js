// Script pour ajouter les clés manquantes de la page de connexion
import fs from 'fs';
import path from 'path';

console.log('🔧 Ajout des traductions manquantes de la page de connexion...\n');

// Traductions pour les 3 clés manquantes
const missingTranslations = {
    'fr': {
        'emptyFields': 'Veuillez remplir tous les champs',
        'loginError': 'Erreur de connexion',
        'loginErrorTitle': 'Erreur de connexion'
    },
    'en': {
        'emptyFields': 'Please fill in all fields',
        'loginError': 'Login error',
        'loginErrorTitle': 'Login Error'
    },
    'es': {
        'emptyFields': 'Por favor, complete todos los campos',
        'loginError': 'Error de inicio de sesión',
        'loginErrorTitle': 'Error de Inicio de Sesión'
    },
    'ar': {
        'emptyFields': 'يرجى ملء جميع الحقول',
        'loginError': 'خطأ في تسجيل الدخول',
        'loginErrorTitle': 'خطأ في تسجيل الدخول'
    },
    'zh': {
        'emptyFields': '请填写所有字段',
        'loginError': '登录错误',
        'loginErrorTitle': '登录错误'
    },
    'pt': {
        'emptyFields': 'Por favor, preencha todos os campos',
        'loginError': 'Erro de login',
        'loginErrorTitle': 'Erro de Login'
    },
    'nl': {
        'emptyFields': 'Vul alle velden in',
        'loginError': 'Inlogfout',
        'loginErrorTitle': 'Inlogfout'
    }
};

const languages = ['fr', 'en', 'es', 'ar', 'zh', 'pt', 'nl'];

languages.forEach(lang => {
    const filePath = path.join('src/locales', `${lang}.json`);

    try {
        const fileContent = fs.readFileSync(filePath, 'utf8');
        const data = JSON.parse(fileContent);

        console.log(`🔤 Traitement de ${lang}.json:`);

        let addedCount = 0;
        const translations = missingTranslations[lang];

        Object.keys(translations).forEach(key => {
            if (!data.translation[key]) {
                data.translation[key] = translations[key];
                addedCount++;
                console.log(`  ➕ Ajouté "${key}": "${translations[key]}"`);
            } else {
                console.log(`  ⚪ "${key}" déjà présent`);
            }
        });

        // Sauvegarder le fichier
        fs.writeFileSync(filePath, JSON.stringify(data, null, 4), 'utf8');

        if (addedCount > 0) {
            console.log(`✅ ${lang}.json: ${addedCount} traductions ajoutées`);
        } else {
            console.log(`✅ ${lang}.json: Aucune traduction à ajouter`);
        }
        console.log('');

    } catch (error) {
        console.error(`❌ Erreur pour ${lang}.json:`, error.message);
    }
});

console.log('🎉 Traductions de la page de connexion ajoutées avec succès !');
console.log('🔄 Rechargez votre application pour voir les changements.');

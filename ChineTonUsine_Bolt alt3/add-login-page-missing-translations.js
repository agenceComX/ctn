// Script pour ajouter les clés manquantes de LoginPage.tsx
import fs from 'fs';
import path from 'path';

console.log('🔧 Ajout des clés manquantes pour LoginPage.tsx...\n');

// Traductions pour les clés manquantes
const translations = {
    fr: {
        'agreementSuffix': '.',
        'andOur': 'et notre',
        'googleLoginError': 'Erreur de connexion Google',
        'signInWithGoogle': 'Se connecter avec Google',
        'termsOfUse': 'Conditions d\'utilisation'
    },
    en: {
        'agreementSuffix': '.',
        'andOur': 'and our',
        'googleLoginError': 'Google login error',
        'signInWithGoogle': 'Sign in with Google',
        'termsOfUse': 'Terms of Use'
    },
    es: {
        'agreementSuffix': '.',
        'andOur': 'y nuestro',
        'googleLoginError': 'Error de inicio de sesión con Google',
        'signInWithGoogle': 'Iniciar sesión con Google',
        'termsOfUse': 'Términos de uso'
    },
    ar: {
        'agreementSuffix': '.',
        'andOur': 'وسياسة',
        'googleLoginError': 'خطأ في تسجيل الدخول بجوجل',
        'signInWithGoogle': 'تسجيل الدخول بجوجل',
        'termsOfUse': 'شروط الاستخدام'
    },
    zh: {
        'agreementSuffix': '。',
        'andOur': '和我们的',
        'googleLoginError': 'Google登录错误',
        'signInWithGoogle': '使用Google登录',
        'termsOfUse': '使用条款'
    },
    pt: {
        'agreementSuffix': '.',
        'andOur': 'e nossa',
        'googleLoginError': 'Erro de login do Google',
        'signInWithGoogle': 'Entrar com Google',
        'termsOfUse': 'Termos de uso'
    },
    nl: {
        'agreementSuffix': '.',
        'andOur': 'en ons',
        'googleLoginError': 'Google inlogfout',
        'signInWithGoogle': 'Inloggen met Google',
        'termsOfUse': 'Gebruiksvoorwaarden'
    }
};

const languages = ['fr', 'en', 'es', 'ar', 'zh', 'pt', 'nl'];

languages.forEach(lang => {
    const filePath = path.join('src/locales', `${lang}.json`);

    try {
        // Lire le fichier existant
        const fileContent = fs.readFileSync(filePath, 'utf8');
        const data = JSON.parse(fileContent);

        // Vérifier que la structure translation existe
        if (!data.translation) {
            data.translation = {};
        }

        // Ajouter les nouvelles traductions
        const newTranslations = translations[lang];
        let addedCount = 0;

        Object.keys(newTranslations).forEach(key => {
            if (!data.translation[key]) {
                data.translation[key] = newTranslations[key];
                addedCount++;
            }
        });

        // Écrire le fichier mis à jour
        fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf8');

        console.log(`✅ ${lang}.json: ${addedCount} nouvelles clés ajoutées`);

    } catch (error) {
        console.error(`❌ Erreur pour ${lang}.json:`, error.message);
    }
});

console.log('\n🎉 Toutes les clés manquantes de LoginPage.tsx ont été ajoutées !');
console.log('\n📋 Clés ajoutées:');
console.log('- agreementSuffix');
console.log('- andOur');
console.log('- googleLoginError');
console.log('- signInWithGoogle');
console.log('- termsOfUse');

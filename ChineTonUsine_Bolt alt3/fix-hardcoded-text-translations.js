// Script pour ajouter toutes les nouvelles clés de traduction nécessaires
import fs from 'fs';
import path from 'path';

console.log('🔧 Ajout des nouvelles clés de traduction pour corriger l\'interface...\n');

const newTranslations = {
    fr: {
        'universalLoginTitle': '🌟 Connexion Universelle',
        'universalLoginDescription': 'Connectez-vous simplement avec votre email et mot de passe. Votre rôle sera automatiquement attribué.',
        'simplifiedAccess': '🚀 Accès Simplifié',
        'simplifiedAccessDescription': 'Plus besoin de choisir votre rôle. Connectez-vous directement avec vos identifiants.',
        'connecting': 'Connexion...',
        'signInWithGoogle': 'Se connecter avec Google',
        'googleLoginError': 'Erreur de connexion Google'
    },
    en: {
        'universalLoginTitle': '🌟 Universal Login',
        'universalLoginDescription': 'Simply sign in with your email and password. Your role will be automatically assigned.',
        'simplifiedAccess': '🚀 Simplified Access',
        'simplifiedAccessDescription': 'No need to choose your role. Sign in directly with your credentials.',
        'connecting': 'Connecting...',
        'signInWithGoogle': 'Sign in with Google',
        'googleLoginError': 'Google login error'
    },
    es: {
        'universalLoginTitle': '🌟 Inicio de Sesión Universal',
        'universalLoginDescription': 'Simplemente inicie sesión con su email y contraseña. Su rol será asignado automáticamente.',
        'simplifiedAccess': '🚀 Acceso Simplificado',
        'simplifiedAccessDescription': 'No necesita elegir su rol. Inicie sesión directamente con sus credenciales.',
        'connecting': 'Conectando...',
        'signInWithGoogle': 'Iniciar sesión con Google',
        'googleLoginError': 'Error de inicio de sesión con Google'
    },
    ar: {
        'universalLoginTitle': '🌟 تسجيل الدخول العالمي',
        'universalLoginDescription': 'ادخل ببساطة باستخدام بريدك الإلكتروني وكلمة المرور. سيتم تعيين دورك تلقائيًا.',
        'simplifiedAccess': '🚀 وصول مبسط',
        'simplifiedAccessDescription': 'لا حاجة لاختيار دورك. ادخل مباشرة باستخدام بياناتك.',
        'connecting': 'جاري الاتصال...',
        'signInWithGoogle': 'تسجيل الدخول بجوجل',
        'googleLoginError': 'خطأ في تسجيل الدخول بجوجل'
    },
    zh: {
        'universalLoginTitle': '🌟 通用登录',
        'universalLoginDescription': '只需使用您的电子邮件和密码登录。您的角色将自动分配。',
        'simplifiedAccess': '🚀 简化访问',
        'simplifiedAccessDescription': '无需选择您的角色。直接使用您的凭据登录。',
        'connecting': '连接中...',
        'signInWithGoogle': '使用Google登录',
        'googleLoginError': 'Google登录错误'
    },
    pt: {
        'universalLoginTitle': '🌟 Login Universal',
        'universalLoginDescription': 'Simplesmente faça login com seu email e senha. Seu papel será automaticamente atribuído.',
        'simplifiedAccess': '🚀 Acesso Simplificado',
        'simplifiedAccessDescription': 'Não há necessidade de escolher seu papel. Faça login diretamente com suas credenciais.',
        'connecting': 'Conectando...',
        'signInWithGoogle': 'Entrar com Google',
        'googleLoginError': 'Erro de login do Google'
    },
    nl: {
        'universalLoginTitle': '🌟 Universele Login',
        'universalLoginDescription': 'Log eenvoudig in met uw e-mail en wachtwoord. Uw rol wordt automatisch toegewezen.',
        'simplifiedAccess': '🚀 Vereenvoudigde Toegang',
        'simplifiedAccessDescription': 'U hoeft uw rol niet te kiezen. Log direct in met uw gegevens.',
        'connecting': 'Verbinden...',
        'signInWithGoogle': 'Inloggen met Google',
        'googleLoginError': 'Google inlogfout'
    }
};

const languages = ['fr', 'en', 'es', 'ar', 'zh', 'pt', 'nl'];

languages.forEach(lang => {
    const filePath = path.join('src/locales', `${lang}.json`);

    try {
        const fileContent = fs.readFileSync(filePath, 'utf8');
        const data = JSON.parse(fileContent);

        if (!data.translation) {
            data.translation = {};
        }

        const langTranslations = newTranslations[lang];
        let addedCount = 0;

        Object.keys(langTranslations).forEach(key => {
            if (!data.translation[key]) {
                data.translation[key] = langTranslations[key];
                addedCount++;
            }
        });

        fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf8');

        console.log(`✅ ${lang}.json: ${addedCount} nouvelles clés ajoutées`);

    } catch (error) {
        console.error(`❌ Erreur pour ${lang}.json:`, error.message);
    }
});

console.log('\n🎉 Toutes les nouvelles clés de traduction ont été ajoutées !');
console.log('🔄 Rechargez la page pour voir les traductions.');

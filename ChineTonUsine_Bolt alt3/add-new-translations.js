// Script pour ajouter les nouvelles traductions manquantes
import fs from 'fs';
import path from 'path';

console.log('🔧 Ajout des nouvelles traductions manquantes...\n');

// Nouvelles traductions à ajouter
const newTranslations = {
    fr: {
        'orContinueWith': 'Ou continuer avec',
        'continueWithGoogle': 'Continuer avec Google',
        'dontHaveAccount': 'Vous n\'avez pas de compte ?',
        'createAccount': 'Créer un compte',
        'bySigningUp': 'En vous inscrivant, vous acceptez nos',
        'termsOfService': 'Conditions de service',
        'andOurPrivacyPolicy': 'et notre Politique de confidentialité'
    },
    en: {
        'orContinueWith': 'Or continue with',
        'continueWithGoogle': 'Continue with Google',
        'dontHaveAccount': 'Don\'t have an account?',
        'createAccount': 'Create account',
        'bySigningUp': 'By signing up, you agree to our',
        'termsOfService': 'Terms of Service',
        'andOurPrivacyPolicy': 'and our Privacy Policy'
    },
    es: {
        'orContinueWith': 'O continúa con',
        'continueWithGoogle': 'Continuar con Google',
        'dontHaveAccount': '¿No tienes una cuenta?',
        'createAccount': 'Crear cuenta',
        'bySigningUp': 'Al registrarte, aceptas nuestros',
        'termsOfService': 'Términos de servicio',
        'andOurPrivacyPolicy': 'y nuestra Política de privacidad'
    },
    ar: {
        'orContinueWith': 'أو تابع مع',
        'continueWithGoogle': 'متابعة مع جوجل',
        'dontHaveAccount': 'ليس لديك حساب؟',
        'createAccount': 'إنشاء حساب',
        'bySigningUp': 'بالتسجيل، فإنك توافق على',
        'termsOfService': 'شروط الخدمة',
        'andOurPrivacyPolicy': 'وسياسة الخصوصية الخاصة بنا'
    },
    zh: {
        'orContinueWith': '或继续使用',
        'continueWithGoogle': '使用Google继续',
        'dontHaveAccount': '没有账户？',
        'createAccount': '创建账户',
        'bySigningUp': '通过注册，您同意我们的',
        'termsOfService': '服务条款',
        'andOurPrivacyPolicy': '和我们的隐私政策'
    },
    pt: {
        'orContinueWith': 'Ou continue com',
        'continueWithGoogle': 'Continuar com Google',
        'dontHaveAccount': 'Não tem uma conta?',
        'createAccount': 'Criar conta',
        'bySigningUp': 'Ao se inscrever, você concorda com nossos',
        'termsOfService': 'Termos de serviço',
        'andOurPrivacyPolicy': 'e nossa Política de privacidade'
    },
    nl: {
        'orContinueWith': 'Of ga verder met',
        'continueWithGoogle': 'Doorgaan met Google',
        'dontHaveAccount': 'Geen account?',
        'createAccount': 'Account aanmaken',
        'bySigningUp': 'Door je aan te melden, ga je akkoord met onze',
        'termsOfService': 'Servicevoorwaarden',
        'andOurPrivacyPolicy': 'en ons Privacybeleid'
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
        const langTranslations = newTranslations[lang];
        let addedCount = 0;

        Object.keys(langTranslations).forEach(key => {
            if (!data.translation[key]) {
                data.translation[key] = langTranslations[key];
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

console.log('\n🎉 Toutes les nouvelles traductions ont été ajoutées !');
console.log('\n📋 Clés ajoutées:');
console.log('- orContinueWith');
console.log('- continueWithGoogle');
console.log('- dontHaveAccount');
console.log('- createAccount');
console.log('- bySigningUp');
console.log('- termsOfService');
console.log('- andOurPrivacyPolicy');

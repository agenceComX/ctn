// Script pour identifier et ajouter les clés de traduction manquantes visibles dans l'interface
import fs from 'fs';
import path from 'path';

console.log('🔧 Ajout des traductions manquantes détectées dans l\'interface...\n');

// Traductions basées sur ce qui est visible dans l'image
const interfaceTranslations = {
    fr: {
        // Textes visibles en anglais dans l'interface qui doivent être traduits
        'Continue with Google': 'Continuer avec Google',
        'Don\'t have an account?': 'Vous n\'avez pas de compte ?',
        'Create account': 'Créer un compte',
        'Terms of Service': 'Conditions de service',
        'Privacy Policy': 'Politique de confidentialité',
        'By signing up, you agree to our': 'En vous inscrivant, vous acceptez nos',
        'and our': 'et notre',
        'Or continue with': 'Ou continuer avec',

        // Clés potentielles manquantes
        'continueWithGoogle': 'Continuer avec Google',
        'dontHaveAccount': 'Vous n\'avez pas de compte ?',
        'createAccount': 'Créer un compte',
        'bySigningUp': 'En vous inscrivant, vous acceptez nos',
        'andOur': 'et notre',
        'googleSignIn': 'Continuer avec Google',
        'noAccount': 'Vous n\'avez pas de compte ?',
        'signUpNow': 'Créer un compte',
        'agreeToTerms': 'En vous inscrivant, vous acceptez nos'
    },
    en: {
        'Continue with Google': 'Continue with Google',
        'Don\'t have an account?': 'Don\'t have an account?',
        'Create account': 'Create account',
        'Terms of Service': 'Terms of Service',
        'Privacy Policy': 'Privacy Policy',
        'By signing up, you agree to our': 'By signing up, you agree to our',
        'and our': 'and our',
        'Or continue with': 'Or continue with',

        'continueWithGoogle': 'Continue with Google',
        'dontHaveAccount': 'Don\'t have an account?',
        'createAccount': 'Create account',
        'bySigningUp': 'By signing up, you agree to our',
        'andOur': 'and our',
        'googleSignIn': 'Continue with Google',
        'noAccount': 'Don\'t have an account?',
        'signUpNow': 'Create account',
        'agreeToTerms': 'By signing up, you agree to our'
    }
};

// Répliquer pour toutes les autres langues
const otherLangs = {
    es: {
        'continueWithGoogle': 'Continuar con Google',
        'dontHaveAccount': '¿No tienes una cuenta?',
        'createAccount': 'Crear cuenta',
        'bySigningUp': 'Al registrarte, aceptas nuestros',
        'andOur': 'y nuestra',
        'googleSignIn': 'Continuar con Google',
        'noAccount': '¿No tienes una cuenta?',
        'signUpNow': 'Crear cuenta',
        'agreeToTerms': 'Al registrarte, aceptas nuestros'
    },
    ar: {
        'continueWithGoogle': 'متابعة مع جوجل',
        'dontHaveAccount': 'ليس لديك حساب؟',
        'createAccount': 'إنشاء حساب',
        'bySigningUp': 'بالتسجيل، فإنك توافق على',
        'andOur': 'وسياسة',
        'googleSignIn': 'متابعة مع جوجل',
        'noAccount': 'ليس لديك حساب؟',
        'signUpNow': 'إنشاء حساب',
        'agreeToTerms': 'بالتسجيل، فإنك توافق على'
    },
    zh: {
        'continueWithGoogle': '使用Google继续',
        'dontHaveAccount': '没有账户？',
        'createAccount': '创建账户',
        'bySigningUp': '通过注册，您同意我们的',
        'andOur': '和我们的',
        'googleSignIn': '使用Google继续',
        'noAccount': '没有账户？',
        'signUpNow': '创建账户',
        'agreeToTerms': '通过注册，您同意我们的'
    },
    pt: {
        'continueWithGoogle': 'Continuar com Google',
        'dontHaveAccount': 'Não tem uma conta?',
        'createAccount': 'Criar conta',
        'bySigningUp': 'Ao se inscrever, você concorda com nossos',
        'andOur': 'e nossa',
        'googleSignIn': 'Continuar com Google',
        'noAccount': 'Não tem uma conta?',
        'signUpNow': 'Criar conta',
        'agreeToTerms': 'Ao se inscrever, você concorda com nossos'
    },
    nl: {
        'continueWithGoogle': 'Doorgaan met Google',
        'dontHaveAccount': 'Geen account?',
        'createAccount': 'Account aanmaken',
        'bySigningUp': 'Door je aan te melden, ga je akkoord met onze',
        'andOur': 'en ons',
        'googleSignIn': 'Doorgaan met Google',
        'noAccount': 'Geen account?',
        'signUpNow': 'Account aanmaken',
        'agreeToTerms': 'Door je aan te melden, ga je akkoord met onze'
    }
};

// Combiner toutes les traductions
const allTranslations = {
    ...interfaceTranslations,
    ...otherLangs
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

        let addedCount = 0;
        const langTranslations = allTranslations[lang];

        if (langTranslations) {
            Object.keys(langTranslations).forEach(key => {
                if (!data.translation[key]) {
                    data.translation[key] = langTranslations[key];
                    addedCount++;
                }
            });
        }

        fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf8');
        console.log(`✅ ${lang}.json: ${addedCount} nouvelles clés ajoutées`);

    } catch (error) {
        console.error(`❌ Erreur pour ${lang}.json:`, error.message);
    }
});

console.log('\n🎉 Nouvelles traductions d\'interface ajoutées !');
console.log('🔄 Essayez de recharger la page pour voir les changements.');

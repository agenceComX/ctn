const fs = require('fs');
const path = require('path');

// Traductions complètes extraites manuellement de l'ancien système
const fullTranslations = {
    "fr": {
        "home": "Accueil",
        "search": "Rechercher",
        "search.placeholder": "Rechercher des produits...",
        "dashboard": "Tableau de bord",
        "nav.login": "Connexion",
        "logout": "Déconnexion",
        "discover": "Découvrir",
        "email": "Email",
        "password": "Mot de passe",
        "confirmPassword": "Confirmer le mot de passe",
        "login": "Connexion",
        "register": "Inscription",
        "loginDescription": "Connectez-vous pour accéder à votre compte",
        "accountType": "Type de compte",
        "role.customer": "Client",
        "role.supplier": "Fournisseur",
        "role.sourcer": "Sourceur",
        "role.influencer": "Influenceur",
        "emailPlaceholder": "votre@email.com",
        "passwordPlaceholder": "••••••••",
        "rememberMe": "Se souvenir de moi",
        "forgotPassword": "Mot de passe oublié ?",
        "loginButton": "Se connecter",
        "loggingIn": "Connexion...",
        "createAccount": "Créer un compte",
        "registerDescription": "Créez votre compte pour commencer",
        "fullName": "Nom complet",
        "yourNamePlaceholder": "Votre nom complet",
        "nameRequired": "Le nom est requis",
        "emailRequired": "L'email est requis",
        "passwordMinLength": "Le mot de passe doit contenir au moins 6 caractères",
        "passwordsDoNotMatch": "Les mots de passe ne correspondent pas",
        "registrationError": "Erreur d'inscription",
        "creatingAccount": "Création du compte...",
        "createMyAccount": "Créer mon compte",
        "hasAccountQuestion": "Vous avez déjà un compte ?",
        "role.customerTitle": "Client",
        "role.supplierTitle": "Fournisseur",
        "role.sourcerTitle": "Sourceur",
        "role.customerDescription": "Acheter des produits aux fournisseurs",
        "role.supplierDescription": "Vendre vos produits aux clients",
        "role.sourcerDescription": "Aider les clients à trouver les meilleurs fournisseurs"
    },
    "en": {
        "home": "Home",
        "search": "Search",
        "search.placeholder": "Search for products...",
        "dashboard": "Dashboard",
        "nav.login": "Login",
        "logout": "Logout",
        "discover": "Discover",
        "email": "Email",
        "password": "Password",
        "confirmPassword": "Confirm Password",
        "login": "Login",
        "register": "Register",
        "loginDescription": "Sign in to access your account",
        "accountType": "Account Type",
        "role.customer": "Customer",
        "role.supplier": "Supplier",
        "role.sourcer": "Sourcer",
        "role.influencer": "Influencer",
        "emailPlaceholder": "your@email.com",
        "passwordPlaceholder": "••••••••",
        "rememberMe": "Remember me",
        "forgotPassword": "Forgot password?",
        "loginButton": "Sign in",
        "loggingIn": "Signing in...",
        "createAccount": "Create Account",
        "registerDescription": "Create your account to get started",
        "fullName": "Full Name",
        "yourNamePlaceholder": "Your full name",
        "nameRequired": "Name is required",
        "emailRequired": "Email is required",
        "passwordMinLength": "Password must be at least 6 characters",
        "passwordsDoNotMatch": "Passwords do not match",
        "registrationError": "Registration error",
        "creatingAccount": "Creating account...",
        "createMyAccount": "Create My Account",
        "hasAccountQuestion": "Already have an account?",
        "role.customerTitle": "Customer",
        "role.supplierTitle": "Supplier",
        "role.sourcerTitle": "Sourcer",
        "role.customerDescription": "Buy products from suppliers",
        "role.supplierDescription": "Sell your products to customers",
        "role.sourcerDescription": "Help customers find the best suppliers"
    },
    "es": {
        "home": "Inicio",
        "search": "Buscar",
        "search.placeholder": "Buscar productos...",
        "dashboard": "Panel",
        "nav.login": "Acceso",
        "logout": "Cerrar sesión",
        "discover": "Descubrir",
        "email": "Correo electrónico",
        "password": "Contraseña",
        "confirmPassword": "Confirmar contraseña",
        "login": "Acceso",
        "register": "Registro"
    },
    "ar": {
        "home": "الرئيسية",
        "search": "بحث",
        "search.placeholder": "البحث عن المنتجات...",
        "dashboard": "لوحة القيادة",
        "nav.login": "تسجيل الدخول",
        "logout": "تسجيل الخروج",
        "discover": "اكتشف",
        "email": "البريد الإلكتروني",
        "password": "كلمة المرور",
        "confirmPassword": "تأكيد كلمة المرور",
        "login": "تسجيل الدخول",
        "register": "التسجيل"
    },
    "zh": {
        "home": "首页",
        "search": "搜索",
        "search.placeholder": "搜索产品...",
        "dashboard": "仪表板",
        "nav.login": "登录",
        "logout": "登出",
        "discover": "发现",
        "email": "邮箱",
        "password": "密码",
        "confirmPassword": "确认密码",
        "login": "登录",
        "register": "注册"
    },
    "pt": {
        "home": "Início",
        "search": "Pesquisar",
        "search.placeholder": "Pesquisar produtos...",
        "dashboard": "Painel",
        "nav.login": "Entrar",
        "logout": "Sair",
        "discover": "Descobrir",
        "email": "Email",
        "password": "Senha",
        "confirmPassword": "Confirmar senha",
        "login": "Entrar",
        "register": "Registrar"
    },
    "nl": {
        "home": "Home",
        "search": "Zoeken",
        "search.placeholder": "Zoek naar producten...",
        "dashboard": "Dashboard",
        "nav.login": "Inloggen",
        "logout": "Uitloggen",
        "discover": "Ontdekken",
        "email": "Email",
        "password": "Wachtwoord",
        "confirmPassword": "Bevestig wachtwoord",
        "login": "Inloggen",
        "register": "Registreren"
    }
};

const languages = ['fr', 'en', 'es', 'ar', 'zh', 'pt', 'nl'];

// Remplacer complètement chaque fichier de traductions
for (const lang of languages) {
    const translations = fullTranslations[lang] || {};

    const fileContent = {
        translation: translations
    };

    const filePath = path.join(__dirname, `src/locales/${lang}.json`);
    fs.writeFileSync(filePath, JSON.stringify(fileContent, null, 2), 'utf8');
    console.log(`✅ Fichier ${lang}.json remplacé avec ${Object.keys(translations).length} traductions`);
}

console.log('✅ Migration des traductions terminée avec succès !');

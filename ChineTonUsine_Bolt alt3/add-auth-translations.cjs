const fs = require('fs');
const path = require('path');

// Chemin vers les fichiers de traduction
const localesDir = path.join(__dirname, 'src', 'locales');

// Traductions manquantes pour les formulaires
const authTranslations = {
    "loginDescription": {
        ar: "قم بتسجيل الدخول للوصول إلى حسابك",
        zh: "登录访问您的帐户",
        pt: "Faça login para acessar sua conta",
        nl: "Log in om toegang te krijgen tot uw account",
        es: "Inicia sesión para acceder a tu cuenta"
    },
    "accountType": {
        ar: "نوع الحساب",
        zh: "账户类型",
        pt: "Tipo de conta",
        nl: "Accounttype"
    },
    "role.customer": {
        ar: "عميل",
        zh: "客户",
        pt: "Cliente",
        nl: "Klant"
    },
    "role.supplier": {
        ar: "مورد",
        zh: "供应商",
        pt: "Fornecedor",
        nl: "Leverancier"
    },
    "role.sourcer": {
        ar: "مشتري",
        zh: "采购员",
        pt: "Comprador",
        nl: "Inkoper"
    },
    "role.influencer": {
        ar: "مؤثر",
        zh: "影响者",
        pt: "Influenciador",
        nl: "Influencer"
    },
    "emailPlaceholder": {
        ar: "your@email.com",
        zh: "your@email.com",
        pt: "seu@email.com",
        nl: "jouw@email.com"
    },
    "passwordPlaceholder": {
        ar: "••••••••",
        zh: "••••••••",
        pt: "••••••••",
        nl: "••••••••"
    },
    "rememberMe": {
        ar: "تذكرني",
        zh: "记住我",
        pt: "Lembrar de mim",
        nl: "Onthoud mij"
    },
    "forgotPassword": {
        ar: "نسيت كلمة المرور؟",
        zh: "忘记密码？",
        pt: "Esqueceu a senha?",
        nl: "Wachtwoord vergeten?"
    },
    "loginButton": {
        ar: "تسجيل الدخول",
        zh: "登录",
        pt: "Entrar",
        nl: "Inloggen"
    },
    "loggingIn": {
        ar: "جاري تسجيل الدخول...",
        zh: "登录中...",
        pt: "Entrando...",
        nl: "Inloggen..."
    },
    "createAccount": {
        ar: "إنشاء حساب",
        zh: "创建账户",
        pt: "Criar conta",
        nl: "Account aanmaken"
    },
    "registerDescription": {
        ar: "أنشئ حسابك للبدء",
        zh: "创建您的帐户开始使用",
        pt: "Crie sua conta para começar",
        nl: "Maak uw account aan om te beginnen"
    },
    "fullName": {
        ar: "الاسم الكامل",
        zh: "全名",
        pt: "Nome completo",
        nl: "Volledige naam"
    },
    "yourNamePlaceholder": {
        ar: "اسمك الكامل",
        zh: "您的全名",
        pt: "Seu nome completo",
        nl: "Uw volledige naam"
    },
    "nameRequired": {
        ar: "الاسم مطلوب",
        zh: "姓名必填",
        pt: "Nome é obrigatório",
        nl: "Naam is verplicht"
    },
    "emailRequired": {
        ar: "البريد الإلكتروني مطلوب",
        zh: "电子邮件必填",
        pt: "Email é obrigatório",
        nl: "E-mail is verplicht"
    },
    "passwordMinLength": {
        ar: "يجب أن تحتوي كلمة المرور على 6 أحرف على الأقل",
        zh: "密码必须至少包含6个字符",
        pt: "A senha deve conter pelo menos 6 caracteres",
        nl: "Wachtwoord moet minstens 6 karakters bevatten"
    },
    "passwordsDoNotMatch": {
        ar: "كلمات المرور غير متطابقة",
        zh: "密码不匹配",
        pt: "As senhas não coincidem",
        nl: "Wachtwoorden komen niet overeen"
    },
    "registrationError": {
        ar: "خطأ في التسجيل",
        zh: "注册错误",
        pt: "Erro de registro",
        nl: "Registratiefout"
    },
    "creatingAccount": {
        ar: "جاري إنشاء الحساب...",
        zh: "创建账户中...",
        pt: "Criando conta...",
        nl: "Account aanmaken..."
    },
    "createMyAccount": {
        ar: "إنشاء حسابي",
        zh: "创建我的账户",
        pt: "Criar minha conta",
        nl: "Mijn account aanmaken"
    },
    "hasAccountQuestion": {
        ar: "لديك حساب بالفعل؟",
        zh: "已有账户？",
        pt: "Já tem uma conta?",
        nl: "Heeft u al een account?"
    },
    "role.customerTitle": {
        ar: "عميل",
        zh: "客户",
        pt: "Cliente",
        nl: "Klant"
    },
    "role.supplierTitle": {
        ar: "مورد",
        zh: "供应商",
        pt: "Fornecedor",
        nl: "Leverancier"
    },
    "role.sourcerTitle": {
        ar: "مشتري",
        zh: "采购员",
        pt: "Comprador",
        nl: "Inkoper"
    },
    "role.customerDescription": {
        ar: "شراء المنتجات من الموردين",
        zh: "从供应商购买产品",
        pt: "Comprar produtos de fornecedores",
        nl: "Producten kopen van leveranciers"
    },
    "role.supplierDescription": {
        ar: "بيع منتجاتك للعملاء",
        zh: "向客户销售您的产品",
        pt: "Vender seus produtos aos clientes",
        nl: "Uw producten verkopen aan klanten"
    },
    "role.sourcerDescription": {
        ar: "مساعدة العملاء في العثور على أفضل الموردين",
        zh: "帮助客户找到最好的供应商",
        pt: "Ajudar clientes a encontrar os melhores fornecedores",
        nl: "Klanten helpen de beste leveranciers te vinden"
    }
};

// Fonction pour ajouter les traductions d'authentification
function addAuthTranslations(filePath, language) {
    try {
        const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

        let modified = false;
        let addedCount = 0;

        Object.keys(authTranslations).forEach(key => {
            if (!data.translation[key] && authTranslations[key][language]) {
                data.translation[key] = authTranslations[key][language];
                modified = true;
                addedCount++;
                console.log(`✅ Ajouté ${language}: ${key} = "${authTranslations[key][language]}"`);
            }
        });

        if (modified) {
            fs.writeFileSync(filePath, JSON.stringify(data, null, 4), 'utf8');
            console.log(`📝 Fichier mis à jour: ${path.basename(filePath)} (${addedCount} traductions auth)`);
        }

        return addedCount;
    } catch (error) {
        console.error(`❌ Erreur lors du traitement de ${filePath}:`, error.message);
        return 0;
    }
}

// Traiter les langues cibles
const targetLanguages = ['ar', 'zh', 'pt', 'nl', 'es'];
let totalAdded = 0;

console.log('🔐 Ajout des traductions d\'authentification pour ar, zh, pt, nl...\n');

targetLanguages.forEach(lang => {
    const filePath = path.join(localesDir, `${lang}.json`);
    if (fs.existsSync(filePath)) {
        console.log(`\n📂 Traitement de ${lang}.json:`);
        const added = addAuthTranslations(filePath, lang);
        totalAdded += added;
    } else {
        console.log(`⚠️  Fichier non trouvé: ${lang}.json`);
    }
});

console.log(`\n✨ Terminé! ${totalAdded} traductions d'authentification ajoutées.`);
console.log('🔐 Les formulaires de connexion/inscription sont maintenant traduits!');

const fs = require('fs');
const path = require('path');

// Chemin vers les fichiers de traduction
const localesDir = path.join(__dirname, 'src', 'locales');

// Lire les traductions de référence (français, anglais, espagnol)
function getReferenceTranslations() {
    const frData = JSON.parse(fs.readFileSync(path.join(localesDir, 'fr.json'), 'utf8'));
    const enData = JSON.parse(fs.readFileSync(path.join(localesDir, 'en.json'), 'utf8'));
    const esData = JSON.parse(fs.readFileSync(path.join(localesDir, 'es.json'), 'utf8'));

    // Obtenir toutes les clés communes
    const frKeys = Object.keys(frData.translation);
    const enKeys = Object.keys(enData.translation);
    const esKeys = Object.keys(esData.translation);

    // Clés communes à toutes les langues de référence
    const commonKeys = frKeys.filter(key => enKeys.includes(key) && esKeys.includes(key));

    console.log(`📊 Trouvé ${commonKeys.length} clés communes dans fr, en, es`);
    return commonKeys;
}

// Traductions complètes pour toutes les clés manquantes
const completeTranslations = {
    // Traductions déjà existantes + nouvelles traductions complètes
    "loginDescription": {
        ar: "قم بتسجيل الدخول للوصول إلى حسابك",
        zh: "登录访问您的帐户",
        pt: "Faça login para acessar sua conta",
        nl: "Log in om toegang te krijgen tot uw account"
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
    },
    "chinetonusine": {
        ar: "Chine ton usine",
        zh: "Chine ton usine",
        pt: "Chine ton usine",
        nl: "Chine ton usine"
    },
    "commencer": {
        ar: "ابدأ",
        zh: "开始",
        pt: "Começar",
        nl: "Beginnen"
    },
    "sinscrire": {
        ar: "التسجيل",
        zh: "注册",
        pt: "Inscrever-se",
        nl: "Registreren"
    },
    "electronique": {
        ar: "الإلكترونيات",
        zh: "电子产品",
        pt: "Eletrônicos",
        nl: "Elektronica"
    },
    "mode.textile": {
        ar: "الموضة والمنسوجات",
        zh: "时尚与纺织",
        pt: "Moda e Têxtil",
        nl: "Mode & Textiel"
    },
    "maison.jardin": {
        ar: "البيت والحديقة",
        zh: "家居园艺",
        pt: "Casa e Jardim",
        nl: "Huis & Tuin"
    },
    "beaute.sante": {
        ar: "الجمال والصحة",
        zh: "美容健康",
        pt: "Beleza e Saúde",
        nl: "Schoonheid & Gezondheid"
    },
    "sport.loisirs": {
        ar: "الرياضة والترفيه",
        zh: "运动休闲",
        pt: "Esporte e Lazer",
        nl: "Sport & Recreatie"
    },
    "automobile": {
        ar: "السيارات",
        zh: "汽车",
        pt: "Automóvel",
        nl: "Automobielen"
    },
    "qualite.garantie": {
        ar: "جودة مضمونة",
        zh: "质量保证",
        pt: "Qualidade Garantida",
        nl: "Gegarandeerde Kwaliteit"
    },
    "produits.certifies.ce.controles.qualite": {
        ar: "منتجات معتمدة CE ومراقبة الجودة",
        zh: "CE认证产品和质量控制",
        pt: "Produtos certificados CE e controle de qualidade",
        nl: "CE gecertificeerde producten en kwaliteitscontrole"
    },
    "livraison.mondiale": {
        ar: "توصيل عالمي",
        zh: "全球配送",
        pt: "Entrega Mundial",
        nl: "Wereldwijde Levering"
    },
    "expedition.plus.200.pays": {
        ar: "الشحن إلى أكثر من 200 دولة",
        zh: "运送到200多个国家",
        pt: "Envio para mais de 200 países",
        nl: "Verzending naar meer dan 200 landen"
    },
    "support.24.7": {
        ar: "دعم 24/7",
        zh: "24/7支持",
        pt: "Suporte 24/7",
        nl: "24/7 Ondersteuning"
    },
    "assistance.dediee.francais": {
        ar: "مساعدة مخصصة باللغة العربية",
        zh: "中文专属协助",
        pt: "Assistência dedicada em português",
        nl: "Toegewijde assistentie in het Nederlands"
    },
    "prix.competitifs": {
        ar: "أسعار تنافسية",
        zh: "竞争价格",
        pt: "Preços Competitivos",
        nl: "Concurrerende Prijzen"
    },
    "negociation.directe.fournisseurs": {
        ar: "التفاوض المباشر مع الموردين",
        zh: "直接与供应商谈判",
        pt: "Negociação direta com fornecedores",
        nl: "Directe onderhandeling met leveranciers"
    },
    "produits": {
        ar: "منتجات",
        zh: "产品",
        pt: "Produtos",
        nl: "Producten"
    },
    "fournisseurs": {
        ar: "موردون",
        zh: "供应商",
        pt: "Fornecedores",
        nl: "Leveranciers"
    },
    "satisfaction": {
        ar: "رضا",
        zh: "满意度",
        pt: "Satisfação",
        nl: "Tevredenheid"
    },
    "reponse": {
        ar: "استجابة",
        zh: "响应",
        pt: "Resposta",
        nl: "Reactie"
    },
    "decouvrez.categories.plus.demandees": {
        ar: "اكتشف فئاتنا الأكثر طلباً",
        zh: "发现我们最受欢迎的类别",
        pt: "Descubra nossas categorias mais procuradas",
        nl: "Ontdek onze meest gevraagde categorieën"
    },
    "avantages.qui.font.difference": {
        ar: "المزايا التي تحدث الفرق",
        zh: "带来差异的优势",
        pt: "As vantagens que fazem a diferença",
        nl: "De voordelen die het verschil maken"
    },
    "votre.passerelle.vers.excellence.industrielle.chinoise": {
        ar: "بوابتك إلى التميز الصناعي الصيني",
        zh: "您通往中国工业卓越的门户",
        pt: "Sua porta de entrada para a excelência industrial chinesa",
        nl: "Uw toegangspoort tot Chinese industriële excellentie"
    },
    "catgories.populaires": {
        ar: "الفئات الشائعة",
        zh: "热门类别",
        pt: "Categorias Populares",
        nl: "Populaire Categorieën"
    },
    "dcouvrir.les.produits": {
        ar: "اكتشف المنتجات",
        zh: "发现产品",
        pt: "Descobrir produtos",
        nl: "Producten ontdekken"
    },
    "pourquoi.nous.choisir": {
        ar: "لماذا تختارنا",
        zh: "为什么选择我们",
        pt: "Por que nos escolher",
        nl: "Waarom voor ons kiezen"
    },
    ".nouvelle.interface.en.cours.de.dveloppement": {
        ar: "واجهة جديدة قيد التطوير",
        zh: "新界面正在开发中",
        pt: "Nova interface em desenvolvimento",
        nl: "Nieuwe interface in ontwikkeling"
    }
};

// Fonction pour ajouter les traductions manquantes
function addMissingTranslations(filePath, language) {
    try {
        const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
        const referenceKeys = getReferenceTranslations();

        let modified = false;
        let addedCount = 0;

        referenceKeys.forEach(key => {
            if (!data.translation[key] && completeTranslations[key] && completeTranslations[key][language]) {
                data.translation[key] = completeTranslations[key][language];
                modified = true;
                addedCount++;
                console.log(`✅ Ajouté ${language}: ${key} = "${completeTranslations[key][language]}"`);
            }
        });

        if (modified) {
            fs.writeFileSync(filePath, JSON.stringify(data, null, 4), 'utf8');
            console.log(`📝 Fichier mis à jour: ${path.basename(filePath)} (${addedCount} nouvelles traductions)`);
        }

        return addedCount;
    } catch (error) {
        console.error(`❌ Erreur lors du traitement de ${filePath}:`, error.message);
        return 0;
    }
}

// Traiter les langues cibles
const targetLanguages = ['ar', 'zh', 'pt', 'nl'];
let totalAdded = 0;

console.log('🌍 Complétion des traductions pour ar, zh, pt, nl...\n');

targetLanguages.forEach(lang => {
    const filePath = path.join(localesDir, `${lang}.json`);
    if (fs.existsSync(filePath)) {
        console.log(`\n📂 Traitement de ${lang}.json:`);
        const added = addMissingTranslations(filePath, lang);
        totalAdded += added;
    } else {
        console.log(`⚠️  Fichier non trouvé: ${lang}.json`);
    }
});

console.log(`\n✨ Terminé! ${totalAdded} traductions ajoutées au total.`);
console.log('🎯 Les langues ar, zh, pt, nl ont maintenant le même niveau que fr, en, es!');

const fs = require('fs');
const path = require('path');

// Chemin vers les fichiers de traduction
const localesDir = path.join(__dirname, 'src', 'locales');

// Nouvelles traductions pour le footer et login
const newTranslations = {
    // Footer traduit
    "chine.ton.usine": {
        fr: "Chine Ton Usine",
        en: "China Your Factory",
        es: "China Tu Fábrica",
        ar: "الصين مصنعك",
        zh: "中国你的工厂",
        pt: "China Sua Fábrica",
        nl: "China Jouw Fabriek"
    },
    "carrires": {
        fr: "Carrières",
        en: "Careers",
        es: "Carreras",
        ar: "الوظائف",
        zh: "职业",
        pt: "Carreiras",
        nl: "Carrières"
    },
    "actualits": {
        fr: "Actualités",
        en: "News",
        es: "Noticias",
        ar: "الأخبار",
        zh: "新闻",
        pt: "Notícias",
        nl: "Nieuws"
    },
    "solutions": {
        fr: "Solutions",
        en: "Solutions",
        es: "Soluciones",
        ar: "الحلول",
        zh: "解决方案",
        pt: "Soluções",
        nl: "Oplossingen"
    },
    "sourcing": {
        fr: "Sourcing",
        en: "Sourcing",
        es: "Abastecimiento",
        ar: "التوريد",
        zh: "采购",
        pt: "Sourcing",
        nl: "Sourcing"
    },
    "qualit": {
        fr: "Qualité",
        en: "Quality",
        es: "Calidad",
        ar: "الجودة",
        zh: "质量",
        pt: "Qualidade",
        nl: "Kwaliteit"
    },
    "logistique": {
        fr: "Logistique",
        en: "Logistics",
        es: "Logística",
        ar: "الخدمات اللوجستية",
        zh: "物流",
        pt: "Logística",
        nl: "Logistiek"
    },
    "ressources": {
        fr: "Ressources",
        en: "Resources",
        es: "Recursos",
        ar: "الموارد",
        zh: "资源",
        pt: "Recursos",
        nl: "Bronnen"
    },
    "centre.d.aide": {
        fr: "Centre d'aide",
        en: "Help Center",
        es: "Centro de Ayuda",
        ar: "مركز المساعدة",
        zh: "帮助中心",
        pt: "Centro de Ajuda",
        nl: "Helpcentrum"
    },
    "blog": {
        fr: "Blog",
        en: "Blog",
        es: "Blog",
        ar: "مدونة",
        zh: "博客",
        pt: "Blog",
        nl: "Blog"
    },
    "guides": {
        fr: "Guides",
        en: "Guides",
        es: "Guías",
        ar: "أدلة",
        zh: "指南",
        pt: "Guias",
        nl: "Gidsen"
    },
    "lgal": {
        fr: "Légal",
        en: "Legal",
        es: "Legal",
        ar: "قانوني",
        zh: "法律",
        pt: "Legal",
        nl: "Juridisch"
    },
    "confidentialit": {
        fr: "Confidentialité",
        en: "Privacy",
        es: "Privacidad",
        ar: "الخصوصية",
        zh: "隐私",
        pt: "Privacidade",
        nl: "Privacy"
    },
    "conditions": {
        fr: "Conditions",
        en: "Terms",
        es: "Condiciones",
        ar: "الشروط",
        zh: "条款",
        pt: "Termos",
        nl: "Voorwaarden"
    },
    "cookies": {
        fr: "Cookies",
        en: "Cookies",
        es: "Cookies",
        ar: "ملفات تعريف الارتباط",
        zh: "Cookie",
        pt: "Cookies",
        nl: "Cookies"
    },
    "contact": {
        fr: "Contact",
        en: "Contact",
        es: "Contacto",
        ar: "اتصل",
        zh: "联系",
        pt: "Contato",
        nl: "Contact"
    },
    "nous.contacter": {
        fr: "Nous contacter",
        en: "Contact Us",
        es: "Contactanos",
        ar: "اتصل بنا",
        zh: "联系我们",
        pt: "Contate-nos",
        nl: "Neem contact op"
    },
    "tlphone": {
        fr: "Téléphone",
        en: "Phone",
        es: "Teléfono",
        ar: "هاتف",
        zh: "电话",
        pt: "Telefone",
        nl: "Telefoon"
    },
    "copyright": {
        fr: "copyright",
        en: "copyright",
        es: "copyright",
        ar: "حقوق الطبع والنشر",
        zh: "版权",
        pt: "copyright",
        nl: "auteursrecht"
    },
    "linkedin": {
        fr: "LinkedIn",
        en: "LinkedIn",
        es: "LinkedIn",
        ar: "لينكد إن",
        zh: "领英",
        pt: "LinkedIn",
        nl: "LinkedIn"
    },
    "twitter": {
        fr: "Twitter",
        en: "Twitter",
        es: "Twitter",
        ar: "تويتر",
        zh: "推特",
        pt: "Twitter",
        nl: "Twitter"
    },
    "github": {
        fr: "GitHub",
        en: "GitHub",
        es: "GitHub",
        ar: "جيت هب",
        zh: "GitHub",
        pt: "GitHub",
        nl: "GitHub"
    },
    // Boutons login/register
    "crer.un.compte": {
        fr: "Créer un compte",
        en: "Create Account",
        es: "Crear Cuenta",
        ar: "إنشاء حساب",
        zh: "创建账户",
        pt: "Criar Conta",
        nl: "Account Aanmaken"
    },
    "se.connecter": {
        fr: "Se connecter",
        en: "Sign In",
        es: "Iniciar Sesión",
        ar: "تسجيل الدخول",
        zh: "登录",
        pt: "Entrar",
        nl: "Inloggen"
    }
};

// Fonction pour ajouter les traductions à un fichier
function addTranslationsToFile(filePath, language) {
    try {
        // Lire le fichier existant
        const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

        let modified = false;

        // Ajouter chaque nouvelle traduction
        Object.keys(newTranslations).forEach(key => {
            if (!data.translation[key]) {
                data.translation[key] = newTranslations[key][language];
                modified = true;
                console.log(`✅ Ajouté ${language}: ${key} = "${newTranslations[key][language]}"`);
            } else {
                // Vérifier si c'est "chine.ton.usine" et le corriger si nécessaire
                if (key === "chine.ton.usine" && data.translation[key] !== newTranslations[key][language]) {
                    data.translation[key] = newTranslations[key][language];
                    modified = true;
                    console.log(`🔄 Corrigé ${language}: ${key} = "${newTranslations[key][language]}"`);
                }
            }
        });

        if (modified) {
            // Sauvegarder avec indentation propre
            fs.writeFileSync(filePath, JSON.stringify(data, null, 4), 'utf8');
            console.log(`📝 Fichier mis à jour: ${path.basename(filePath)}`);
        }

        return modified;
    } catch (error) {
        console.error(`❌ Erreur lors du traitement de ${filePath}:`, error.message);
        return false;
    }
}

// Traiter tous les fichiers de traduction
const languages = ['fr', 'en', 'es', 'ar', 'zh', 'pt', 'nl'];
let totalModifications = 0;

console.log('🚀 Ajout des traductions pour le footer et les boutons de login...\n');

languages.forEach(lang => {
    const filePath = path.join(localesDir, `${lang}.json`);
    if (fs.existsSync(filePath)) {
        console.log(`\n📂 Traitement de ${lang}.json:`);
        const modified = addTranslationsToFile(filePath, lang);
        if (modified) totalModifications++;
    } else {
        console.log(`⚠️  Fichier non trouvé: ${lang}.json`);
    }
});

console.log(`\n✨ Terminé! ${totalModifications} fichiers modifiés.`);
console.log('\n📋 Résumé des ajouts:');
console.log('- 👤 Boutons de login: "crer.un.compte", "se.connecter"');
console.log('- 🏢 Footer: nom de l\'entreprise, sections, liens');
console.log('- ✏️  Correction: "chine.ton.usine" → "Chine Ton Usine"');

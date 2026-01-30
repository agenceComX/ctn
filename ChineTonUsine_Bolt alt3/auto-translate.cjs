const fs = require('fs');
const path = require('path');

// Configuration pour la traduction automatique
const targetLanguages = {
    'fr': 'français',
    'en': 'English',
    'es': 'español',
    'ar': 'العربية',
    'zh': '中文',
    'pt': 'português',
    'nl': 'Nederlands'
};

// Fonction pour extraire les textes hardcodés des fichiers
function extractTextsFromFile(filePath) {
    try {
        const content = fs.readFileSync(filePath, 'utf8');
        const texts = new Set();

        // Patterns pour extraire les textes
        const patterns = [
            // Textes entre guillemets simples ou doubles
            /'([^'\\]|\\.)*'/g,
            /"([^"\\]|\\.)*"/g,
            // Textes dans les aria-label, placeholder, title, alt
            /(?:aria-label|placeholder|title|alt)=["']([^"']+)["']/g,
            // Textes dans les balises JSX
            />([^<>{}]+)</g,
            // Textes après des props comme children
            /children=["']([^"']+)["']/g
        ];

        patterns.forEach(pattern => {
            let match;
            while ((match = pattern.exec(content)) !== null) {
                const text = match[1];
                if (text && text.trim().length > 1 &&
                    !text.includes('{') &&
                    !text.includes('$') &&
                    !text.includes('import') &&
                    !text.includes('export') &&
                    !text.includes('const') &&
                    !text.includes('function') &&
                    !text.includes('class') &&
                    !text.includes('src=') &&
                    !text.includes('href=') &&
                    !text.includes('.') && text.length < 100 &&
                    /^[A-Za-zÀ-ÿ0-9\s,!?.:;-]+$/.test(text)) {
                    texts.add(text.trim());
                }
            }
        });

        return Array.from(texts);
    } catch (error) {
        console.error(`Erreur lors de la lecture de ${filePath}:`, error.message);
        return [];
    }
}

// Fonction pour scanner récursivement les fichiers
function scanDirectory(dir, extensions = ['.tsx', '.ts', '.jsx', '.js']) {
    let allTexts = [];

    function scanRecursive(currentDir) {
        const items = fs.readdirSync(currentDir);

        for (const item of items) {
            const fullPath = path.join(currentDir, item);
            const stat = fs.statSync(fullPath);

            if (stat.isDirectory() && !item.startsWith('.') && !['node_modules', 'dist', 'build'].includes(item)) {
                scanRecursive(fullPath);
            } else if (stat.isFile() && extensions.some(ext => item.endsWith(ext))) {
                const texts = extractTextsFromFile(fullPath);
                allTexts = allTexts.concat(texts);
                if (texts.length > 0) {
                    console.log(`📄 ${fullPath}: ${texts.length} textes trouvés`);
                }
            }
        }
    }

    scanRecursive(dir);
    return [...new Set(allTexts)]; // Supprimer les doublons
}

// Fonction pour créer une clé de traduction à partir du texte
function createTranslationKey(text) {
    return text
        .toLowerCase()
        .replace(/[^a-z0-9\s]/g, '')
        .replace(/\s+/g, '.')
        .substring(0, 50);
}

// Dictionnaire de traductions basiques (pour éviter les API)
const basicTranslations = {
    // Navigation
    'Accueil': { en: 'Home', es: 'Inicio', ar: 'الرئيسية', zh: '首页', pt: 'Início', nl: 'Home' },
    'Rechercher': { en: 'Search', es: 'Buscar', ar: 'بحث', zh: '搜索', pt: 'Pesquisar', nl: 'Zoeken' },
    'Connexion': { en: 'Login', es: 'Iniciar sesión', ar: 'تسجيل الدخول', zh: '登录', pt: 'Entrar', nl: 'Inloggen' },
    'Déconnexion': { en: 'Logout', es: 'Cerrar sesión', ar: 'تسجيل الخروج', zh: '登出', pt: 'Sair', nl: 'Uitloggen' },
    'Découvrir': { en: 'Discover', es: 'Descubrir', ar: 'اكتشف', zh: '发现', pt: 'Descobrir', nl: 'Ontdekken' },

    // Formulaires
    'Email': { en: 'Email', es: 'Correo electrónico', ar: 'البريد الإلكتروني', zh: '邮箱', pt: 'Email', nl: 'Email' },
    'Mot de passe': { en: 'Password', es: 'Contraseña', ar: 'كلمة المرور', zh: '密码', pt: 'Senha', nl: 'Wachtwoord' },
    'Enregistrer': { en: 'Save', es: 'Guardar', ar: 'حفظ', zh: '保存', pt: 'Salvar', nl: 'Opslaan' },
    'Annuler': { en: 'Cancel', es: 'Cancelar', ar: 'إلغاء', zh: '取消', pt: 'Cancelar', nl: 'Annuleren' },
    'Supprimer': { en: 'Delete', es: 'Eliminar', ar: 'حذف', zh: '删除', pt: 'Excluir', nl: 'Verwijderen' },
    'Modifier': { en: 'Edit', es: 'Editar', ar: 'تحرير', zh: '编辑', pt: 'Editar', nl: 'Bewerken' },

    // Actions
    'Ajouter': { en: 'Add', es: 'Agregar', ar: 'إضافة', zh: '添加', pt: 'Adicionar', nl: 'Toevoegen' },
    'Créer': { en: 'Create', es: 'Crear', ar: 'إنشاء', zh: '创建', pt: 'Criar', nl: 'Maken' },
    'Voir': { en: 'View', es: 'Ver', ar: 'عرض', zh: '查看', pt: 'Ver', nl: 'Bekijken' },
    'Télécharger': { en: 'Download', es: 'Descargar', ar: 'تنزيل', zh: '下载', pt: 'Baixar', nl: 'Downloaden' },

    // Interface
    'Chargement': { en: 'Loading', es: 'Cargando', ar: 'جاري التحميل', zh: '加载中', pt: 'Carregando', nl: 'Laden' },
    'Erreur': { en: 'Error', es: 'Error', ar: 'خطأ', zh: '错误', pt: 'Erro', nl: 'Fout' },
    'Succès': { en: 'Success', es: 'Éxito', ar: 'نجح', zh: '成功', pt: 'Sucesso', nl: 'Succes' },

    // Statuts
    'Actif': { en: 'Active', es: 'Activo', ar: 'نشط', zh: '活跃', pt: 'Ativo', nl: 'Actief' },
    'Inactif': { en: 'Inactive', es: 'Inactivo', ar: 'غير نشط', zh: '不活跃', pt: 'Inativo', nl: 'Inactief' },
    'En attente': { en: 'Pending', es: 'Pendiente', ar: 'معلق', zh: '待处理', pt: 'Pendente', nl: 'In afwachting' },

    // Business
    'Client': { en: 'Customer', es: 'Cliente', ar: 'عميل', zh: '客户', pt: 'Cliente', nl: 'Klant' },
    'Fournisseur': { en: 'Supplier', es: 'Proveedor', ar: 'مورد', zh: '供应商', pt: 'Fornecedor', nl: 'Leverancier' },
    'Produit': { en: 'Product', es: 'Producto', ar: 'منتج', zh: '产品', pt: 'Produto', nl: 'Product' },
    'Commande': { en: 'Order', es: 'Pedido', ar: 'طلب', zh: '订单', pt: 'Pedido', nl: 'Bestelling' },
    'Prix': { en: 'Price', es: 'Precio', ar: 'السعر', zh: '价格', pt: 'Preço', nl: 'Prijs' },
    'Quantité': { en: 'Quantity', es: 'Cantidad', ar: 'الكمية', zh: '数量', pt: 'Quantidade', nl: 'Hoeveelheid' }
};

// Fonction principale
function generateAutomaticTranslations() {
    console.log('🚀 Génération automatique des traductions...\n');

    // Scanner le projet
    const projectDir = path.join(__dirname, 'src');
    console.log('📂 Scan du répertoire:', projectDir);

    const extractedTexts = scanDirectory(projectDir);
    console.log(`\n✨ ${extractedTexts.length} textes uniques extraits\n`);

    // Créer les traductions pour chaque langue
    const translations = {};

    Object.keys(targetLanguages).forEach(lang => {
        translations[lang] = {};

        // Charger les traductions existantes
        const langFile = path.join(__dirname, `src/locales/${lang}.json`);
        if (fs.existsSync(langFile)) {
            try {
                const existing = JSON.parse(fs.readFileSync(langFile, 'utf8'));
                translations[lang] = { ...existing.translation };
            } catch (e) {
                console.log(`⚠️  Erreur lecture ${lang}.json:`, e.message);
            }
        }

        // Ajouter les nouvelles traductions
        extractedTexts.forEach(text => {
            const key = createTranslationKey(text);

            // Si pas encore traduit
            if (!translations[lang][key]) {
                if (lang === 'fr') {
                    translations[lang][key] = text;
                } else if (basicTranslations[text] && basicTranslations[text][lang]) {
                    translations[lang][key] = basicTranslations[text][lang];
                } else {
                    // Garder le texte français en attendant une vraie traduction
                    translations[lang][key] = text + ` (${lang})`;
                }
            }
        });
    });

    // Sauvegarder les fichiers de traductions
    Object.keys(targetLanguages).forEach(lang => {
        const langFile = path.join(__dirname, `src/locales/${lang}.json`);
        const content = {
            translation: translations[lang]
        };

        fs.writeFileSync(langFile, JSON.stringify(content, null, 2), 'utf8');
        console.log(`✅ ${lang}.json mis à jour - ${Object.keys(translations[lang]).length} traductions`);
    });

    console.log('\n🎉 Traductions automatiques générées !');
    console.log('\n📝 Prochaines étapes :');
    console.log('1. Remplacez les textes hardcodés par {t("cle")} dans vos composants');
    console.log('2. Améliorez les traductions automatiques si nécessaire');
    console.log('3. Testez le changement de langue');
}

// Exécuter le script
if (require.main === module) {
    generateAutomaticTranslations();
}

module.exports = { generateAutomaticTranslations };

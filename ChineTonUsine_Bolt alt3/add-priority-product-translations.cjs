const fs = require('fs');
const path = require('path');

// Clés prioritaires pour les pages produits avec leurs traductions
const priorityTranslations = {
    // Clés les plus critiques pour ProductDetailPageB2B et ProductsPageB2B
    "produit.non.trouv": {
        fr: "Produit non trouvé",
        en: "Product not found",
        es: "Producto no encontrado",
        ar: "المنتج غير موجود",
        zh: "未找到产品",
        pt: "Produto não encontrado",
        nl: "Product niet gevonden"
    },
    "ajoute.au.devis.message": {
        fr: "ajouté au devis",
        en: "added to quote",
        es: "añadido al presupuesto",
        ar: "مضاف إلى عرض السعر",
        zh: "已添加到报价",
        pt: "adicionado ao orçamento",
        nl: "toegevoegd aan offerte"
    },
    "retire.des.favoris": {
        fr: "retiré des favoris",
        en: "removed from favorites",
        es: "eliminado de favoritos",
        ar: "إزالة من المفضلة",
        zh: "从收藏夹中移除",
        pt: "removido dos favoritos",
        nl: "verwijderd uit favorieten"
    },
    "ajoute.aux.favoris": {
        fr: "ajouté aux favoris",
        en: "added to favorites",
        es: "añadido a favoritos",
        ar: "مضاف إلى المفضلة",
        zh: "添加到收藏夹",
        pt: "adicionado aos favoritos",
        nl: "toegevoegd aan favorieten"
    },
    "repond.en": {
        fr: "Répond en",
        en: "Responds in",
        es: "Responde en",
        ar: "يجيب في",
        zh: "回复时间",
        pt: "Responde em",
        nl: "Reageert binnen"
    },
    "couleur": {
        fr: "Couleur",
        en: "Color",
        es: "Color",
        ar: "اللون",
        zh: "颜色",
        pt: "Cor",
        nl: "Kleur"
    },
    "materiau": {
        fr: "Matériau",
        en: "Material",
        es: "Material",
        ar: "المادة",
        zh: "材料",
        pt: "Material",
        nl: "Materiaal"
    },
    "quantite.moq": {
        fr: "Quantité (MOQ:",
        en: "Quantity (MOQ:",
        es: "Cantidad (MOQ:",
        ar: "الكمية (الحد الأدنى:",
        zh: "数量（最小起订量：",
        pt: "Quantidade (MOQ:",
        nl: "Hoeveelheid (MOQ:"
    },
    "prix.total": {
        fr: "Prix total",
        en: "Total price",
        es: "Precio total",
        ar: "السعر الإجمالي",
        zh: "总价",
        pt: "Preço total",
        nl: "Totaalprijs"
    },
    "reduction.de": {
        fr: "Réduction de",
        en: "Discount of",
        es: "Descuento de",
        ar: "خصم من",
        zh: "折扣",
        pt: "Desconto de",
        nl: "Korting van"
    },
    "appliquee": {
        fr: "appliquée",
        en: "applied",
        es: "aplicado",
        ar: "مطبق",
        zh: "已应用",
        pt: "aplicado",
        nl: "toegepast"
    },
    "par.unite": {
        fr: "par unité",
        en: "per unit",
        es: "por unidad",
        ar: "لكل وحدة",
        zh: "每单位",
        pt: "por unidade",
        nl: "per eenheid"
    },
    "livraison.estimee": {
        fr: "Livraison estimée:",
        en: "Estimated delivery:",
        es: "Entrega estimada:",
        ar: "التسليم المقدر:",
        zh: "预计交付：",
        pt: "Entrega estimada:",
        nl: "Geschatte levering:"
    },
    "semaines": {
        fr: "semaines",
        en: "weeks",
        es: "semanas",
        ar: "أسابيع",
        zh: "周",
        pt: "semanas",
        nl: "weken"
    },
    "deja.dans.devis": {
        fr: "Déjà dans le devis",
        en: "Already in quote",
        es: "Ya en el presupuesto",
        ar: "موجود بالفعل في عرض السعر",
        zh: "已在报价中",
        pt: "Já no orçamento",
        nl: "Al in offerte"
    },
    "ajoute": {
        fr: "Ajouté",
        en: "Added",
        es: "Añadido",
        ar: "مضاف",
        zh: "已添加",
        pt: "Adicionado",
        nl: "Toegevoegd"
    },
    "favoris": {
        fr: "Favoris",
        en: "Favorites",
        es: "Favoritos",
        ar: "المفضلة",
        zh: "收藏夹",
        pt: "Favoritos",
        nl: "Favorieten"
    },
    "description.detaillee": {
        fr: "Description détaillée",
        en: "Detailed description",
        es: "Descripción detallada",
        ar: "وصف مفصل",
        zh: "详细描述",
        pt: "Descrição detalhada",
        nl: "Gedetailleerde beschrijving"
    },
    "specifications.techniques": {
        fr: "Spécifications techniques",
        en: "Technical specifications",
        es: "Especificaciones técnicas",
        ar: "المواصفات التقنية",
        zh: "技术规格",
        pt: "Especificações técnicas",
        nl: "Technische specificaties"
    },
    "contacter.le.fournisseur": {
        fr: "Contacter le fournisseur",
        en: "Contact supplier",
        es: "Contactar proveedor",
        ar: "اتصل بالمورد",
        zh: "联系供应商",
        pt: "Contactar fornecedor",
        nl: "Contact opnemen met leverancier"
    },
    "votre.message": {
        fr: "Votre message",
        en: "Your message",
        es: "Su mensaje",
        ar: "رسالتك",
        zh: "您的消息",
        pt: "Sua mensagem",
        nl: "Uw bericht"
    },
    "bonjour.je.suis.intress.par.ce.produit": {
        fr: "Bonjour, je suis intéressé par ce produit...",
        en: "Hello, I'm interested in this product...",
        es: "Hola, estoy interesado en este producto...",
        ar: "مرحبا، أنا مهتم بهذا المنتج...",
        zh: "您好，我对这个产品感兴趣...",
        pt: "Olá, estou interessado neste produto...",
        nl: "Hallo, ik ben geïnteresseerd in dit product..."
    },
    "quantit.souhaite": {
        fr: "Quantité souhaitée",
        en: "Desired quantity",
        es: "Cantidad deseada",
        ar: "الكمية المرغوبة",
        zh: "所需数量",
        pt: "Quantidade desejada",
        nl: "Gewenste hoeveelheid"
    },
    "envoyer.le.message": {
        fr: "Envoyer le message",
        en: "Send message",
        es: "Enviar mensaje",
        ar: "إرسال الرسالة",
        zh: "发送消息",
        pt: "Enviar mensagem",
        nl: "Bericht verzenden"
    },
    "erreur.de.chargement": {
        fr: "Erreur de chargement",
        en: "Loading error",
        es: "Error de carga",
        ar: "خطأ في التحميل",
        zh: "加载错误",
        pt: "Erro de carregamento",
        nl: "Laadtfout"
    },
    "rinitialiser": {
        fr: "Réinitialiser",
        en: "Reset",
        es: "Reiniciar",
        ar: "إعادة تعيين",
        zh: "重置",
        pt: "Redefinir",
        nl: "Reset"
    },
    "aperu.rapide": {
        fr: "Aperçu rapide",
        en: "Quick preview",
        es: "Vista previa rápida",
        ar: "معاينة سريعة",
        zh: "快速预览",
        pt: "Pré-visualização rápida",
        nl: "Snelle voorvertoning"
    },
    "fermer.chap": {
        fr: "Fermer",
        en: "Close",
        es: "Cerrar",
        ar: "إغلاق",
        zh: "关闭",
        pt: "Fechar",
        nl: "Sluiten"
    },
    "variantes.disponibles": {
        fr: "Variantes disponibles",
        en: "Available variants",
        es: "Variantes disponibles",
        ar: "المتغيرات المتاحة",
        zh: "可用变体",
        pt: "Variantes disponíveis",
        nl: "Beschikbare varianten"
    },
    "description": {
        fr: "Description",
        en: "Description",
        es: "Descripción",
        ar: "الوصف",
        zh: "描述",
        pt: "Descrição",
        nl: "Beschrijving"
    },
    "caractristiques": {
        fr: "Caractéristiques",
        en: "Features",
        es: "Características",
        ar: "الخصائص",
        zh: "特征",
        pt: "Características",
        nl: "Kenmerken"
    }
};

const workspaceRoot = 'c:\\Users\\Mon PC\\Desktop\\ChineTonUsine_Bolt alt3\\';
const translationFiles = [
    'src/locales/fr.json',
    'src/locales/en.json',
    'src/locales/es.json',
    'src/locales/ar.json',
    'src/locales/zh.json',
    'src/locales/pt.json',
    'src/locales/nl.json'
];

console.log('🔧 AJOUT DES CLÉS DE TRADUCTION PRIORITAIRES POUR LES PAGES PRODUITS');
console.log('====================================================================');
console.log(`📊 Nombre de clés à ajouter: ${Object.keys(priorityTranslations).length}`);
console.log(`🗂️ Fichiers à modifier: ${translationFiles.length}\n`);

let totalKeysAdded = 0;

for (const filePath of translationFiles) {
    const fullPath = path.join(workspaceRoot, filePath);
    const langCode = path.basename(filePath, '.json');

    console.log(`\n📝 Traitement de ${langCode.toUpperCase()} (${filePath})`);
    console.log('─'.repeat(50));

    if (!fs.existsSync(fullPath)) {
        console.log(`❌ Fichier non trouvé: ${fullPath}`);
        continue;
    }

    try {
        // Lire le fichier existant
        const content = fs.readFileSync(fullPath, 'utf8');
        const translations = JSON.parse(content);

        if (!translations.translation) {
            console.log(`❌ Structure invalide - pas de namespace 'translation'`);
            continue;
        }

        let keysAdded = 0;
        let keysSkipped = 0;

        // Ajouter les nouvelles clés
        for (const [key, translationsByLang] of Object.entries(priorityTranslations)) {
            if (!translations.translation[key]) {
                translations.translation[key] = translationsByLang[langCode] || translationsByLang.fr;
                keysAdded++;
                totalKeysAdded++;
            } else {
                keysSkipped++;
            }
        }

        // Sauvegarder le fichier mis à jour
        const updatedContent = JSON.stringify(translations, null, 2);
        fs.writeFileSync(fullPath, updatedContent, 'utf8');

        console.log(`✅ Clés ajoutées: ${keysAdded}`);
        console.log(`⏭️ Clés existantes ignorées: ${keysSkipped}`);

    } catch (error) {
        console.log(`❌ Erreur lors du traitement de ${filePath}: ${error.message}`);
    }
}

console.log('\n📊 RÉSUMÉ FINAL');
console.log('=====================================');
console.log(`✅ Total des clés ajoutées: ${totalKeysAdded}`);
console.log(`🎯 Taux de couverture amélioré pour les pages produits`);

console.log('\n🔍 CLÉS AJOUTÉES (aperçu):');
const sampleKeys = Object.keys(priorityTranslations).slice(0, 10);
sampleKeys.forEach((key, index) => {
    console.log(`   ${index + 1}. "${key}"`);
});

console.log('\n✅ PAGES PRODUITS MAINTENANT COUVERTES:');
console.log('   • ProductDetailPageB2B.tsx - Interface détaillée des produits B2B');
console.log('   • ProductsPageB2B.tsx - Liste des produits avec filtres');
console.log('   • Formulaires de contact et messages utilisateur');
console.log('   • Gestion des variantes et spécifications');
console.log('   • Messages de notification et états de l\'interface');

console.log('\n🚀 PROCHAINES ÉTAPES RECOMMANDÉES:');
console.log('1. Redémarrer le serveur de développement (npm run dev)');
console.log('2. Tester le changement de langue sur les pages produits');
console.log('3. Vérifier que les textes s\'affichent correctement');
console.log('4. Ajouter les clés restantes si nécessaire');

console.log(`\n🎉 Traductions prioritaires des pages produits ajoutées avec succès !`);

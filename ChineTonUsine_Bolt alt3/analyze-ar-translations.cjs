const fs = require('fs');
const path = require('path');

// Fonction pour analyser le fichier de traduction arabe
function analyzeArabicTranslations() {
    console.log('🔍 ANALYSE DES TRADUCTIONS ARABES');
    console.log('='.repeat(50));

    const arPath = path.join(__dirname, 'src', 'locales', 'ar.json');

    try {
        // Lire le fichier arabe
        const arContent = JSON.parse(fs.readFileSync(arPath, 'utf8'));

        console.log('📋 STRUCTURE GÉNÉRALE:');
        console.log(`- Sections principales: ${Object.keys(arContent).length}`);

        // Analyser la section translation
        if (arContent.translation) {
            const translationKeys = Object.keys(arContent.translation);
            console.log(`- Clés dans "translation": ${translationKeys.length}`);
        } else {
            console.log('❌ Section "translation" manquante!');
        }

        // Analyser les clés en dehors de translation
        const outsideTranslation = Object.keys(arContent).filter(key => key !== 'translation');
        if (outsideTranslation.length > 0) {
            console.log(`⚠️  Clés en dehors de "translation": ${outsideTranslation.length}`);
            outsideTranslation.forEach(key => {
                console.log(`   - ${key}: "${arContent[key]}"`);
            });
        }

        console.log('\n🔍 ANALYSE DES CATÉGORIES:');

        if (arContent.translation) {
            const categories = {
                'Authentication': [],
                'Navigation': [],
                'Admin': [],
                'Products': [],
                'General': [],
                'Errors': []
            };

            Object.keys(arContent.translation).forEach(key => {
                if (key.includes('login') || key.includes('register') || key.includes('auth') ||
                    key.includes('password') || key.includes('email') || key.includes('signIn') ||
                    key.includes('signUp') || key.includes('google') || key.includes('account')) {
                    categories.Authentication.push(key);
                } else if (key.includes('nav.') || key.includes('home') || key.includes('dashboard') ||
                    key.includes('search') || key.includes('menu')) {
                    categories.Navigation.push(key);
                } else if (key.includes('admin') || key.includes('utilisateur') || key.includes('gestion') ||
                    key.includes('tableau') || key.includes('parametres') || key.includes('role')) {
                    categories.Admin.push(key);
                } else if (key.includes('produit') || key.includes('filtre') || key.includes('contacter') ||
                    key.includes('devis') || key.includes('categories') || key.includes('prix') ||
                    key.includes('stock') || key.includes('moq')) {
                    categories.Products.push(key);
                } else if (key.includes('erreur') || key.includes('error')) {
                    categories.Errors.push(key);
                } else {
                    categories.General.push(key);
                }
            });

            Object.entries(categories).forEach(([category, keys]) => {
                if (keys.length > 0) {
                    console.log(`\n📂 ${category} (${keys.length} clés):`);
                    keys.slice(0, 5).forEach(key => {
                        const value = arContent.translation[key];
                        const truncated = value && value.length > 50 ? value.substring(0, 50) + '...' : value;
                        console.log(`   - ${key}: "${truncated}"`);
                    });
                    if (keys.length > 5) {
                        console.log(`   ... et ${keys.length - 5} autres`);
                    }
                }
            });
        }

        console.log('\n🔍 VÉRIFICATIONS DE QUALITÉ:');

        // Vérifier les doublons
        const values = Object.values(arContent.translation || {});
        const duplicates = values.filter((value, index) => values.indexOf(value) !== index);
        if (duplicates.length > 0) {
            console.log(`⚠️  Traductions dupliquées trouvées: ${duplicates.length}`);
            [...new Set(duplicates)].slice(0, 3).forEach(dup => {
                console.log(`   - "${dup}"`);
            });
        } else {
            console.log('✅ Aucune traduction dupliquée');
        }

        // Vérifier les valeurs vides
        const emptyKeys = Object.entries(arContent.translation || {})
            .filter(([key, value]) => !value || value.trim() === '')
            .map(([key]) => key);

        if (emptyKeys.length > 0) {
            console.log(`⚠️  Clés avec valeurs vides: ${emptyKeys.length}`);
            emptyKeys.slice(0, 5).forEach(key => {
                console.log(`   - ${key}`);
            });
        } else {
            console.log('✅ Aucune valeur vide');
        }

        // Vérifier les caractères arabes
        const nonArabicKeys = Object.entries(arContent.translation || {})
            .filter(([key, value]) => {
                if (typeof value !== 'string') return false;
                // Pattern pour détecter l'arabe (plus permissif pour inclure la ponctuation)
                const arabicPattern = /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/;
                const hasArabic = arabicPattern.test(value);
                const isSpecialCase = value.includes('©') || value.includes('Chine ton usine') ||
                    value.includes('Firebase') || value.includes('CBM') ||
                    value === '.' || value.includes('${') || value.includes('Admin') ||
                    value.includes('B2B') || value.includes('CE');
                return !hasArabic && !isSpecialCase && value.length > 2;
            })
            .map(([key, value]) => ({ key, value }));

        if (nonArabicKeys.length > 0) {
            console.log(`⚠️  Clés sans caractères arabes (${nonArabicKeys.length}):`);
            nonArabicKeys.slice(0, 10).forEach(({ key, value }) => {
                console.log(`   - ${key}: "${value}"`);
            });
            if (nonArabicKeys.length > 10) {
                console.log(`   ... et ${nonArabicKeys.length - 10} autres`);
            }
        } else {
            console.log('✅ Toutes les traductions contiennent des caractères arabes appropriés');
        }

        console.log('\n📊 RÉSUMÉ:');
        console.log(`- Total des clés dans translation: ${Object.keys(arContent.translation || {}).length}`);
        console.log(`- Clés mal placées: ${outsideTranslation.length}`);
        console.log(`- Valeurs vides: ${emptyKeys.length}`);
        console.log(`- Traductions dupliquées: ${duplicates.length}`);
        console.log(`- Traductions non-arabes: ${nonArabicKeys.length}`);

        // Score de qualité
        const totalIssues = outsideTranslation.length + emptyKeys.length + duplicates.length + nonArabicKeys.length;
        const qualityScore = Math.max(0, 100 - (totalIssues * 2));
        console.log(`\n🎯 Score de qualité: ${qualityScore}/100`);

        if (qualityScore >= 90) {
            console.log('🟢 Excellente qualité des traductions');
        } else if (qualityScore >= 70) {
            console.log('🟡 Bonne qualité, quelques améliorations possibles');
        } else {
            console.log('🔴 Améliorations nécessaires');
        }

    } catch (error) {
        console.error('❌ Erreur lors de l\'analyse:', error.message);
    }
}

// Exécuter l'analyse
analyzeArabicTranslations();

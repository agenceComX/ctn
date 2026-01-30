const fs = require('fs');
const path = require('path');

// Script pour prévisualiser les changements avant de les appliquer
function previewChanges() {
    console.log('👀 Aperçu des changements de traduction\n');

    // Analyser quelques fichiers pour voir les changements potentiels
    const testFiles = [
        'src/pages/NotFoundPage.tsx',
        'src/components/Footer.tsx',
        'src/pages/HomePage.tsx'
    ];

    testFiles.forEach(file => {
        const fullPath = path.join(__dirname, file);
        if (fs.existsSync(fullPath)) {
            console.log(`\n📄 Analyse de ${file}:`);
            console.log('─'.repeat(50));

            const content = fs.readFileSync(fullPath, 'utf8');

            // Chercher les textes qui pourraient être traduits
            const patterns = [
                /'([^'<>{}]{3,30})'/g,
                /"([^"<>{}]{3,30})"/g,
                />([A-Z][a-zA-ZÀ-ÿ\s]{3,30})</g
            ];

            const foundTexts = new Set();

            patterns.forEach(pattern => {
                let match;
                while ((match = pattern.exec(content)) !== null) {
                    const text = match[1].trim();
                    if (text.length > 2 &&
                        !text.includes('{') &&
                        !text.includes('$') &&
                        !text.includes('http') &&
                        !text.includes('src') &&
                        /^[A-Za-zÀ-ÿ0-9\s,!?.:;-]+$/.test(text)) {
                        foundTexts.add(text);
                    }
                }
            });

            if (foundTexts.size > 0) {
                Array.from(foundTexts).slice(0, 5).forEach(text => {
                    const key = text.toLowerCase().replace(/[^a-z0-9\s]/g, '').replace(/\s+/g, '.').substring(0, 30);
                    console.log(`  "${text}" → {t('${key}')}`);
                });

                if (foundTexts.size > 5) {
                    console.log(`  ... et ${foundTexts.size - 5} autres textes`);
                }
            } else {
                console.log('  ✨ Aucun texte à traduire trouvé');
            }
        }
    });
}

// Créer un guide manuel pour commencer
function createManualGuide() {
    const guide = `# 📘 Guide Manuel de Traduction

## Comment traduire un composant manuellement

### Étape 1: Importer useLanguage
\`\`\`tsx
import { useLanguage } from '../context/LanguageContext';
\`\`\`

### Étape 2: Utiliser le hook dans le composant
\`\`\`tsx
const { t } = useLanguage();
\`\`\`

### Étape 3: Remplacer les textes hardcodés

#### Avant:
\`\`\`tsx
<button>Sauvegarder</button>
<input placeholder="Entrez votre nom" />
<h1>Bienvenue sur notre site</h1>
\`\`\`

#### Après:
\`\`\`tsx
<button>{t('sauvegarder')}</button>
<input placeholder={t('entrez.votre.nom')} />
<h1>{t('bienvenue.sur.notre.site')}</h1>
\`\`\`

### Étape 4: Ajouter les traductions dans fr.json
\`\`\`json
{
  "translation": {
    "sauvegarder": "Sauvegarder",
    "entrez.votre.nom": "Entrez votre nom",
    "bienvenue.sur.notre.site": "Bienvenue sur notre site"
  }
}
\`\`\`

### Étape 5: Ajouter les traductions dans les autres langues
Les fichiers en.json, es.json, etc. sont déjà pré-remplis !

## ⚡ Raccourcis VS Code recommandés

1. **Rechercher et remplacer** (Ctrl+H)
   - Chercher: \`"([^"]+)"\`
   - Remplacer: \`{t('$1')}\`
   - ⚠️ Attention: vérifiez chaque remplacement !

2. **Recherche globale** (Ctrl+Shift+F)
   - Cherchez les textes hardcodés dans votre projet

## 🎯 Priorités de traduction

1. **Navigation** (Header, Sidebar, Menu)
2. **Formulaires** (Labels, boutons, placeholders)
3. **Messages d'erreur et succès**
4. **Contenu principal des pages**
5. **Footer et liens**

## ✅ Comment tester

1. Changez la langue dans l'interface
2. Vérifiez que tous les textes changent
3. Testez avec différents navigateurs
4. Vérifiez la console pour les erreurs

---
*Guide créé automatiquement - système i18next*
`;

    fs.writeFileSync(path.join(__dirname, 'GUIDE_TRADUCTION_MANUELLE.md'), guide, 'utf8');
    console.log('\n📝 Guide manuel créé: GUIDE_TRADUCTION_MANUELLE.md');
}

// Script principal
previewChanges();
createManualGuide();

console.log('\n🎯 Recommandation:');
console.log('Commencez par traduire manuellement quelques composants importants');
console.log('comme le Header, les formulaires de connexion, etc.');
console.log('\nUtilisez le guide GUIDE_TRADUCTION_MANUELLE.md pour vous aider.');

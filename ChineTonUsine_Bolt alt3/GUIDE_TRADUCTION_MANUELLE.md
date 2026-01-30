# 📘 Guide Manuel de Traduction

## Comment traduire un composant manuellement

### Étape 1: Importer useLanguage
```tsx
import { useLanguage } from '../context/LanguageContext';
```

### Étape 2: Utiliser le hook dans le composant
```tsx
const { t } = useLanguage();
```

### Étape 3: Remplacer les textes hardcodés

#### Avant:
```tsx
<button>Sauvegarder</button>
<input placeholder="Entrez votre nom" />
<h1>Bienvenue sur notre site</h1>
```

#### Après:
```tsx
<button>{t('sauvegarder')}</button>
<input placeholder={t('entrez.votre.nom')} />
<h1>{t('bienvenue.sur.notre.site')}</h1>
```

### Étape 4: Ajouter les traductions dans fr.json
```json
{
  "translation": {
    "sauvegarder": "Sauvegarder",
    "entrez.votre.nom": "Entrez votre nom",
    "bienvenue.sur.notre.site": "Bienvenue sur notre site"
  }
}
```

### Étape 5: Ajouter les traductions dans les autres langues
Les fichiers en.json, es.json, etc. sont déjà pré-remplis !

## ⚡ Raccourcis VS Code recommandés

1. **Rechercher et remplacer** (Ctrl+H)
   - Chercher: `"([^"]+)"`
   - Remplacer: `{t('$1')}`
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

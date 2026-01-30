# Correction des traductions manquantes

## Problème identifié
Les erreurs suivantes apparaissaient dans la console :
- 🔴 Traduction manquante pour la clé: "stock" en langue: [fr/en/es/ar/zh/pt/nl]
- 🔴 Traduction manquante pour la clé: "disponibles" en langue: [fr/en/es/ar/zh/pt/nl]
- 🔴 Traduction manquante pour la clé: "jours" en langue: [fr/en/es/ar/zh/pt/nl]

## Solution appliquée
Ajout des traductions manquantes dans tous les fichiers de langues :

### Français (fr.json)
- ✅ "stock": "stock" (existait déjà)
- ✅ "jours": "jours" (existait déjà)
- ➕ "disponibles": "disponibles" (ajoutée)

### Anglais (en.json)
- ✅ "stock": "stock" (existait déjà)
- ✅ "jours": "days" (existait déjà)
- ➕ "disponibles": "available" (ajoutée)

### Espagnol (es.json)
- ✅ "stock": "stock" (existait déjà)
- ✅ "jours": "días" (existait déjà)
- ➕ "disponibles": "disponibles" (ajoutée)

### Arabe (ar.json)
- ✅ "stock": "المخزون" (existait déjà)
- ✅ "jours": "أيام" (existait déjà)
- ➕ "disponibles": "متاح" (ajoutée)

### Chinois (zh.json)
- ✅ "stock": "库存" (existait déjà)
- ✅ "jours": "天" (existait déjà)
- ➕ "disponibles": "可用" (ajoutée)

### Portugais (pt.json)
- ✅ "stock": "stock" (existait déjà)
- ✅ "jours": "dias" (existait déjà)
- ➕ "disponibles": "disponíveis" (ajoutée)

### Néerlandais (nl.json)
- ✅ "stock": "voorraad" (existait déjà)
- ✅ "jours": "dagen" (existait déjà)
- ➕ "disponibles": "beschikbaar" (ajoutée)

## Résultat
Toutes les clés de traduction manquantes ont été ajoutées. Les erreurs de console devraient maintenant être résolues et les textes s'afficheront correctement dans toutes les langues prises en charge.

## Fichiers modifiés
- `src/locales/fr.json` - ajout de "disponibles"
- `src/locales/en.json` - ajout de "disponibles"
- `src/locales/es.json` - ajout de "disponibles"
- `src/locales/ar.json` - ajout de "disponibles"
- `src/locales/zh.json` - ajout de "disponibles"
- `src/locales/pt.json` - ajout de "disponibles"
- `src/locales/nl.json` - ajout de "disponibles"

# Dossier de maintenance

Ce dossier contient les scripts de maintenance, migration et diagnostic qui ne sont pas nécessaires pour le fonctionnement de l'application en production.

## Structure

```
_maintenance/
├── scripts/           # Scripts utilitaires de maintenance
│   ├── translations/  # Scripts de gestion des traductions
│   ├── users/         # Scripts de gestion des utilisateurs
│   ├── products/      # Scripts de gestion des produits
│   └── diagnostics/   # Scripts de diagnostic
└── docs/              # Documentation de maintenance
```

## Utilisation

Ces scripts doivent être exécutés manuellement lors des opérations de maintenance :

```bash
# Depuis la racine du projet
node _maintenance/scripts/nom-du-script.js
```

## ⚠️ Attention

- Ces scripts ne sont **pas** inclus dans le build de production
- Ils sont exclus par le `.gitignore` pour alléger le dépôt
- Faites une sauvegarde avant toute exécution

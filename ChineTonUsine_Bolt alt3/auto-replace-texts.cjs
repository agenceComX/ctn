const fs = require('fs');
const path = require('path');

// Fonction pour créer une clé de traduction à partir du texte
function createTranslationKey(text) {
    return text
        .toLowerCase()
        .replace(/[^a-z0-9\s]/g, '')
        .replace(/\s+/g, '.')
        .substring(0, 50);
}

// Fonction pour remplacer les textes hardcodés dans un fichier
function replaceHardcodedTexts(filePath) {
    try {
        let content = fs.readFileSync(filePath, 'utf8');
        let modified = false;
        let replacements = 0;

        // Vérifier si le fichier utilise déjà useLanguage
        const hasUseLanguage = content.includes('useLanguage');

        // Patterns pour remplacer les textes
        const patterns = [
            // Textes entre guillemets simples dans JSX
            {
                pattern: />[\s]*'([^'<>{}]{2,50})'[\s]*</g,
                replacement: (match, text) => {
                    const key = createTranslationKey(text);
                    return match.replace(`'${text}'`, `{t('${key}')}`);
                }
            },
            // Textes entre guillemets doubles dans JSX
            {
                pattern: />[\s]*"([^"<>{}]{2,50})"[\s]*</g,
                replacement: (match, text) => {
                    const key = createTranslationKey(text);
                    return match.replace(`"${text}"`, `{t('${key}')}`);
                }
            },
            // Textes sans guillemets dans JSX (simples)
            {
                pattern: />[\s]*([A-Z][a-zA-ZÀ-ÿ\s]{2,30})[\s]*</g,
                replacement: (match, text) => {
                    // Éviter de remplacer du JSX ou du HTML
                    if (text.includes('<') || text.includes('{') || text.includes('=')) return match;
                    const key = createTranslationKey(text);
                    return match.replace(text, `{t('${key}')}`);
                }
            },
            // Placeholder dans les inputs
            {
                pattern: /placeholder=["']([^"']{2,50})["']/g,
                replacement: (match, text) => {
                    const key = createTranslationKey(text);
                    return `placeholder={t('${key}')}`;
                }
            },
            // Title et aria-label
            {
                pattern: /(?:title|aria-label)=["']([^"']{2,50})["']/g,
                replacement: (match, text) => {
                    const key = createTranslationKey(text);
                    const attr = match.startsWith('title') ? 'title' : 'aria-label';
                    return `${attr}={t('${key}')}`;
                }
            }
        ];

        // Appliquer les remplacements
        patterns.forEach(({ pattern, replacement }) => {
            const matches = [...content.matchAll(pattern)];
            matches.forEach(match => {
                const original = match[0];
                const newText = replacement(match[0], match[1]);
                if (original !== newText) {
                    content = content.replace(original, newText);
                    modified = true;
                    replacements++;
                }
            });
        });

        // Ajouter l'import useLanguage si nécessaire
        if (modified && !hasUseLanguage) {
            // Vérifier si c'est un composant React
            if (content.includes('export') && (content.includes('React') || content.includes('FC') || content.includes('function'))) {
                // Trouver la ligne d'import appropriée
                const importLines = content.split('\n').filter(line => line.trim().startsWith('import'));
                if (importLines.length > 0) {
                    const lastImportLine = importLines[importLines.length - 1];
                    const importIndex = content.indexOf(lastImportLine) + lastImportLine.length;

                    const newImport = "\nimport { useLanguage } from '../context/LanguageContext';";
                    content = content.slice(0, importIndex) + newImport + content.slice(importIndex);
                }

                // Ajouter const { t } = useLanguage(); au début du composant
                const componentStart = content.match(/(?:const|function)\s+\w+.*?(?:\{|\()[\s\S]*?\{/);
                if (componentStart) {
                    const insertIndex = componentStart.index + componentStart[0].length;
                    const tDeclaration = "\n  const { t } = useLanguage();\n";
                    content = content.slice(0, insertIndex) + tDeclaration + content.slice(insertIndex);
                }
            }
        }

        // Sauvegarder le fichier si modifié
        if (modified) {
            fs.writeFileSync(filePath, content, 'utf8');
            console.log(`✅ ${path.basename(filePath)} - ${replacements} remplacements`);
        }

        return { modified, replacements };
    } catch (error) {
        console.error(`❌ Erreur avec ${filePath}:`, error.message);
        return { modified: false, replacements: 0 };
    }
}

// Fonction pour traiter récursivement les fichiers
function processDirectory(dir, extensions = ['.tsx', '.jsx']) {
    let totalReplacements = 0;
    let totalFiles = 0;

    function processRecursive(currentDir) {
        const items = fs.readdirSync(currentDir);

        for (const item of items) {
            const fullPath = path.join(currentDir, item);
            const stat = fs.statSync(fullPath);

            if (stat.isDirectory() && !item.startsWith('.') && !['node_modules', 'dist', 'build'].includes(item)) {
                processRecursive(fullPath);
            } else if (stat.isFile() && extensions.some(ext => item.endsWith(ext))) {
                const { modified, replacements } = replaceHardcodedTexts(fullPath);
                if (modified) {
                    totalFiles++;
                    totalReplacements += replacements;
                }
            }
        }
    }

    processRecursive(dir);
    return { totalFiles, totalReplacements };
}

// Fonction principale
function autoReplaceTexts() {
    console.log('🔄 Remplacement automatique des textes hardcodés...\n');

    const projectDir = path.join(__dirname, 'src');
    console.log('📂 Traitement du répertoire:', projectDir);

    const { totalFiles, totalReplacements } = processDirectory(projectDir);

    console.log(`\n🎉 Traitement terminé !`);
    console.log(`📄 ${totalFiles} fichiers modifiés`);
    console.log(`🔄 ${totalReplacements} remplacements effectués`);

    console.log('\n📝 Prochaines étapes :');
    console.log('1. Vérifiez que les imports sont corrects');
    console.log('2. Testez la compilation avec: npm run build');
    console.log('3. Testez le changement de langue');
    console.log('4. Ajustez les traductions si nécessaire');
}

// Créer aussi un script pour créer un exemple de composant traduit
function createExampleComponent() {
    const example = `import React from 'react';
import { useLanguage } from '../context/LanguageContext';

const ExampleComponent: React.FC = () => {
  const { t, language, setLanguage } = useLanguage();

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">{t('bienvenue')}</h1>
      <p className="mb-4">{t('ceci.est.un.exemple')}</p>
      
      <div className="flex space-x-2">
        <button 
          onClick={() => setLanguage('fr')}
          className="px-4 py-2 bg-blue-500 text-white rounded"
        >
          {t('francais')}
        </button>
        <button 
          onClick={() => setLanguage('en')}
          className="px-4 py-2 bg-green-500 text-white rounded"
        >
          {t('anglais')}
        </button>
        <button 
          onClick={() => setLanguage('es')}
          className="px-4 py-2 bg-red-500 text-white rounded"
        >
          {t('espagnol')}
        </button>
      </div>
      
      <p className="mt-4 text-sm text-gray-600">
        {t('langue.actuelle')}: {language}
      </p>
    </div>
  );
};

export default ExampleComponent;`;

    const examplePath = path.join(__dirname, 'src/components/ExampleTranslatedComponent.tsx');
    fs.writeFileSync(examplePath, example, 'utf8');
    console.log('📝 Composant d\'exemple créé: src/components/ExampleTranslatedComponent.tsx');
}

// Exécuter le script
if (require.main === module) {
    autoReplaceTexts();
    createExampleComponent();
}

module.exports = { autoReplaceTexts };

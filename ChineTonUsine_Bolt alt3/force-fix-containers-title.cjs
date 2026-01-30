const fs = require('fs');
const path = require('path');

// Corrections complètes
const corrections = {
    'src/locales/fr.json': {
        '"containers.title": "Containers Title"': '"containers.title": "Liste des Conteneurs"'
    },
    'src/locales/en.json': {
        '"containers.title": "Containers Title"': '"containers.title": "Containers List"'
    },
    'src/locales/es.json': {
        '"containers.title": "Containers Title"': '"containers.title": "Lista de Contenedores"'
    },
    'src/locales/zh.json': {
        '"containers.title": "Containers Title"': '"containers.title": "集装箱列表"'
    },
    'src/locales/ar.json': {
        '"containers.title": "عنوان الحاويات"': '"containers.title": "قائمة الحاويات"'
    },
    'src/locales/pt.json': {
        '"containers.title": "Containers Title"': '"containers.title": "Lista de Contêineres"'
    },
    'src/locales/nl.json': {
        '"containers.title": "Containers Title"': '"containers.title": "Container Lijst"'
    }
};

console.log('🔧 Correction forcée des titres containers...\n');

Object.keys(corrections).forEach(filePath => {
    try {
        let content = fs.readFileSync(filePath, 'utf8');
        let updated = false;

        Object.keys(corrections[filePath]).forEach(oldText => {
            const newText = corrections[filePath][oldText];
            if (content.includes(oldText)) {
                content = content.replace(oldText, newText);
                console.log(`📝 ${filePath}: ${oldText} → ${newText}`);
                updated = true;
            }
        });

        if (updated) {
            fs.writeFileSync(filePath, content, 'utf8');
            console.log(`✅ ${filePath} mis à jour\n`);
        } else {
            console.log(`ℹ️  ${filePath} déjà correct\n`);
        }

    } catch (error) {
        console.error(`❌ Erreur pour ${filePath}:`, error.message);
    }
});

console.log('🎉 Correction forcée terminée !');

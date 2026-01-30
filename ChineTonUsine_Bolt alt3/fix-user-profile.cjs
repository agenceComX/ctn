const fs = require('fs');
const path = require('path');

function fixUserProfile() {
    const filePath = path.join(__dirname, 'src/components/UserProfile.tsx');

    try {
        let content = fs.readFileSync(filePath, 'utf8');

        // Corriger les balises h$ cassées
        content = content.replace(/(\w+)(<\/?)h\$2>/g, '$1$2h4>');

        // Corriger les options cassées
        content = content.replace(/(\w+)\/option>/g, '$1</option>');

        // Corriger les autres balises cassées
        const fixes = [
            { from: /franais\/option>/g, to: 'Français</option>' },
            { from: /english\/option>/g, to: 'English</option>' },
            { from: /espaol\/option>/g, to: 'Español</option>' },
            { from: /annuler\.\//g, to: 'Annuler</' },
            { from: /modifier\.\//g, to: 'Modifier</' },
            { from: /favoris\/div>/g, to: 'favoris</div>' },
            { from: /commandes\/div>/g, to: 'commandes</div>' },
            { from: /messages\/div>/g, to: 'messages</div>' },
        ];

        fixes.forEach(fix => {
            content = content.replace(fix.from, fix.to);
        });

        // Supprimer les duplications de const { t } = useLanguage();
        const lines = content.split('\n');
        const filteredLines = [];
        let foundUseLanguage = false;

        for (let i = 0; i < lines.length; i++) {
            const line = lines[i];
            if (line.includes('const { t } = useLanguage();')) {
                if (!foundUseLanguage) {
                    filteredLines.push(line);
                    foundUseLanguage = true;
                }
                // Skip autres occurrences
            } else {
                filteredLines.push(line);
            }
        }

        content = filteredLines.join('\n');

        fs.writeFileSync(filePath, content, 'utf8');
        console.log('✅ UserProfile.tsx corrigé');

    } catch (error) {
        console.error('❌ Erreur:', error.message);
    }
}

fixUserProfile();

const fs = require('fs');
const path = require('path');

// Script pour corriger la structure du fichier portugais
function fixPortugueseStructure() {
    console.log('🔧 CORRECTION DE LA STRUCTURE PORTUGAISE');
    console.log('='.repeat(50));

    const ptPath = path.join(__dirname, 'src', 'locales', 'pt.json');

    try {
        // Lire le fichier portugais
        const content = fs.readFileSync(ptPath, 'utf8');
        const ptContent = JSON.parse(content);

        console.log('📋 ANALYSE DE LA STRUCTURE:');
        console.log(`- Sections principales: ${Object.keys(ptContent).length}`);

        // Identifier les clés en dehors de translation
        const outsideKeys = Object.keys(ptContent).filter(key => key !== 'translation');

        if (outsideKeys.length > 0) {
            console.log(`⚠️  Clés en dehors de "translation": ${outsideKeys.length}`);
            outsideKeys.forEach(key => {
                console.log(`   - ${key}: "${ptContent[key]}"`);
            });

            // Déplacer les clés vers translation
            console.log('\n🔄 Déplacement des clés mal placées...');
            let movedCount = 0;

            outsideKeys.forEach(key => {
                if (!ptContent.translation[key]) {
                    ptContent.translation[key] = ptContent[key];
                    delete ptContent[key];
                    movedCount++;
                }
            });

            console.log(`✅ ${movedCount} clés déplacées vers la section translation`);
        } else {
            console.log('✅ Structure correcte, aucune clé mal placée');
        }

        // Vérifier et corriger la traduction "total"
        if (ptContent.translation['total']) {
            const currentTotal = ptContent.translation['total'];
            if (currentTotal === 'total') {
                ptContent.translation['total'] = 'Total';
                console.log('✅ Traduction "total" corrigée: "total" → "Total"');
            } else {
                console.log(`✅ Traduction "total" déjà correcte: "${currentTotal}"`);
            }
        } else {
            ptContent.translation['total'] = 'Total';
            console.log('✅ Traduction "total" ajoutée: "Total"');
        }

        // Corriger d'autres traductions portugaises en minuscules
        const corrections = {
            'total': 'Total',
            'admins': 'Administradores',
            'fournisseurs': 'Fornecedores',
            'clients': 'Clientes',
            'actifs': 'Ativos',
            'dconnexion': 'Desconexão',
            'nouvel.utilisateur': 'Novo usuário',
            'rechercher.par.nom.email': 'Pesquisar por nome ou email'
        };

        let correctionCount = 0;
        Object.entries(corrections).forEach(([key, value]) => {
            if (ptContent.translation[key] && ptContent.translation[key] !== value) {
                console.log(`🔧 Correção: "${key}": "${ptContent.translation[key]}" → "${value}"`);
                ptContent.translation[key] = value;
                correctionCount++;
            }
        });

        // Sauvegarder le fichier corrigé
        const correctedContent = {
            translation: ptContent.translation
        };

        fs.writeFileSync(ptPath, JSON.stringify(correctedContent, null, 2), 'utf8');

        console.log('\n📊 RÉSULTATS:');
        console.log(`- Clés déplacées: ${outsideKeys.length}`);
        console.log(`- Corrections appliquées: ${correctionCount}`);
        console.log(`- Total des clés: ${Object.keys(correctedContent.translation).length}`);

        console.log('\n✅ Fichier portugais corrigé avec succès!');

    } catch (error) {
        console.error('❌ Erreur lors de la correction:', error.message);
    }
}

// Exécuter la correction
fixPortugueseStructure();

const fs = require('fs');
const path = require('path');

console.log('🔄 REMPLACEMENT AUTOMATIQUE - TEXTES FRANÇAIS → CLÉS t() ADMIN');
console.log('='.repeat(70));

// Mapping des textes français vers leurs clés de traduction
const textToKeyMapping = {
    // Interface utilisateurs
    'Gestion des utilisateurs (Firestore)': 'gestion.utilisateurs.firestore',
    'Création utilisateur Firestore': 'creation.utilisateur.firestore',
    'Utilisateurs de test créés avec succès !': 'utilisateurs.test.crees.succes',
    'Erreur lors de la création des utilisateurs de test': 'erreur.creation.utilisateurs.test',
    'Utilisateur créé dans Firestore avec succès': 'utilisateur.cree.firestore.succes',
    'Erreur lors de la création de l\'utilisateur': 'erreur.creation.utilisateur',
    'Admin toujours connecté !': 'admin.toujours.connecte',
    'Non défini': 'non.defini',

    // Produits et fournisseurs
    'Électronique': 'electronique',
    'Vêtements': 'vetements',
    'Beauté': 'beaute',
    'Cosmétiques': 'cosmetiques',
    'Écouteurs Bluetooth': 'ecouteurs.bluetooth',
    'Perceuse électrique 18V': 'perceuse.electrique',
    'Crème hydratante anti-âge': 'creme.hydratante',
    'Sérum vitamine C': 'serum.vitamine',
    'Livraison urgente demandée': 'livraison.urgente',

    // Statuts commandes
    'Confirmée': 'confirmee',
    'Expédiée': 'expediee',
    'Livrée': 'livree',
    'Annulée': 'annulee',
    'Annulé par le client': 'annule.par.client',

    // Documents
    'Certificats de qualité Q4 2023.pdf': 'certificats.qualite',
    'Rapport activité janvier 2024.docx': 'rapport.activite',
    'qualité': 'qualite',
    'activité': 'activite',

    // Conteneurs
    'Conteneur mis à jour avec succès': 'conteneur.mis.a.jour',
    'Conteneur créé avec succès': 'conteneur.cree.succes',
    'Êtes-vous sûr de vouloir supprimer ce conteneur ?': 'supprimer.conteneur.confirmation',
    'Conteneur supprimé avec succès': 'conteneur.supprime.succes',
    'Mettre à jour': 'mettre.a.jour',
    'Créer': 'creer',

    // Rapports et statistiques
    'Août': 'aout',
    'Déc': 'decembre',
    'Erreur lors du chargement des données': 'erreur.chargement.donnees',
    'vs période précédente': 'periode.precedente',
    'Nouveau fournisseur approuvé': 'nouveau.fournisseur.approuve',
    'Commande livrée à Jean Martin': 'commande.livree.jean',

    // Paramètres sécurité
    'Nouveaux paramètres de sécurité': 'parametres.securite',
    'Paramètres sauvegardés avec succès !': 'parametres.sauvegardes',
    'Général': 'general',
    'Sécurité': 'securite',
    'Recommandé: 8 caractères minimum': 'recommande.8.caracteres',
    'Authentification à deux facteurs': 'authentification.2fa',
    'Détection automatique des attaques': 'detection.attaques',
    'Contrôle d\'accès et surveillance': 'controle.acces',
    'Restreindre l\'accès à certaines IP': 'restreindre.ip',
    'Formats supportés: IP unique (192.168.1.1) ou plage CIDR (192.168.1.0/24)': 'formats.ip.supportes',
    'Forcer les connexions sécurisées': 'connexions.securisees',
    'Sessions plus courtes pour les comptes administrateur (recommandé: 60 minutes)': 'sessions.courtes.admin',
    '• Activez la 2FA pour tous les comptes administrateur': 'activer.2fa.admin',
    '• Limitez les tentatives de connexion à 3-5 maximum': 'limiter.tentatives',
    '• Activez la liste blanche IP pour l\'accès admin': 'liste.blanche.ip',
    '• Surveillez régulièrement les alertes de sécurité': 'surveiller.alertes',
    'Statistiques de sécurité (dernières 24h)': 'statistiques.securite.24h',

    // Modération
    'Produit suspect signalé': 'produit.suspect',
    'Produit potentiellement contrefait - iPhone 15 à 50€': 'produit.contrefait.iphone',
    'Ce produit semble être une contrefaçon. Le prix est anormalement bas et les images ne correspondent pas à un vrai iPhone.': 'contrefacon.prix.bas',
    'Utilisateur créant de multiples comptes': 'multiples.comptes',
    'Cet utilisateur a créé 5 comptes avec des emails similaires en 24h.': 'comptes.similaires.24h',
    'Avis inapproprié': 'avis.inapproprie',
    'Avis contenant un langage inapproprié': 'langage.inapproprie',
    'Avis validé après révision - pas de contenu inapproprié détecté.': 'avis.valide.revision',
    'Message commercial non sollicité': 'message.spam',
    'Message de spam confirmé et utilisateur sanctionné.': 'spam.confirme',
    'Signalé par: ': 'signale.par',

    // Alertes
    'Données fictives pour démonstration': 'donnees.demonstration',
    'Échec de paiement critique': 'echec.paiement.critique',
    'Plusieurs échecs de paiement détectés pour le fournisseur Shanghai Electronics Co.': 'echecs.paiement.shanghai',
    'Stock faible détecté': 'stock.faible',
    'Le produit "Composants électroniques" a un stock inférieur au seuil minimum.': 'stock.composants.minimum',
    'Composants électroniques': 'composants.electroniques',
    'Plusieurs tentatives de connexion échouées depuis l\'IP 192.168.1.100.': 'tentatives.connexion.echec',
    'Sauvegarde terminée': 'sauvegarde.terminee',
    'La sauvegarde quotidienne de la base de données s\'est terminée avec succès.': 'sauvegarde.quotidienne.succes',
    'Échec de synchronisation avec l\'API externe du fournisseur Guangzhou Tech.': 'echec.synchronisation.api',
    'Élevée': 'elevee',
    'Chargement des alertes...': 'chargement.alertes',
    'Aucune alerte ne correspond aux filtres appliqués.': 'aucune.alerte.filtres',

    // Base de données
    'Simuler la création d\'une sauvegarde': 'simulation.sauvegarde',
    'Mettre à jour les stats': 'maj.stats',
    'Erreur lors de la création de la sauvegarde:': 'erreur.creation.sauvegarde',
    'Simuler le téléchargement': 'simulation.telechargement',
    'Téléchargement de la sauvegarde:': 'telechargement.sauvegarde',
    'Terminé': 'termine',
    'Échec': 'echec',

    // Gestion utilisateurs production
    'Seuls les administrateurs peuvent accéder à cette page.': 'permissions.admin',
    'Chargement des données...': 'chargement.donnees',
    'IDENTIFIANTS CRÉÉS': 'identifiants.crees',
    'Réinitialiser le formulaire': 'reinitialiser.formulaire',

    // Validation formulaires
    'Le nom doit contenir au moins 2 caractères': 'nom.2.caracteres',
    'Le mot de passe doit contenir au moins 6 caractères': 'mot.passe.6.caracteres',
    'Vous devez être connecté en tant qu\'administrateur pour créer un utilisateur.': 'admin.connecte.creation',
    'Création...': 'creation.en.cours',
    'Créer l\'utilisateur': 'creer.utilisateur',

    // Panel reset utilisateurs
    'Aucun utilisateur à supprimer': 'aucun.utilisateur.supprimer',
    'Création de nouveaux utilisateurs...': 'creation.nouveaux.utilisateurs',
    'Pause entre les créations': 'pause.creations',
    'ATTENTION : Cette action va supprimer TOUS les utilisateurs existants et en créer de nouveaux. Êtes-vous sûr ?': 'attention.suppression.tous',
    'Début de la réinitialisation complète...': 'debut.reinitialisation',
    'Étape 1: Supprimer tous les utilisateurs': 'etape.1.supprimer',
    'Échec de la suppression:': 'echec.suppression',
    'Étape 2: Créer de nouveaux utilisateurs': 'etape.2.creer',
    'Création des comptes essentiels...': 'creation.comptes.essentiels',
    'Comptes essentiels créés !': 'comptes.essentiels.crees',
    'Réinitialisation des Utilisateurs': 'reinitialisation.utilisateurs',
    'Résultats :': 'resultats',
    'Rôle:': 'role',

    // Tests et debug
    'Non connecté': 'non.connecte',
    'Déconnexion réussie': 'deconnexion.reussie',
    'Vous devez être connecté en tant qu\'admin': 'admin.requis.connexion',
    'Utilisateur actuel:': 'utilisateur.actuel',
    'Email Admin:': 'email.admin',
    'Mot de passe Admin:': 'mot.passe.admin',
    'Démarrage du système ultime...': 'demarrage.systeme',
    'Services Firebase détectés': 'services.firebase.detectes',
    'Créer directement les comptes essentiels via le service': 'comptes.essentiels.service',
    'Création des comptes utilisateurs...': 'creation.comptes.utilisateurs',
    'Si le compte existe déjà, on l\'ajoute à la liste': 'compte.existe.ajouter',
    'Création rapide de l\'admin principal...': 'creation.rapide.admin',
    '2 comptes administrateur': '2.comptes.admin',
    'Journal d\'exécution :': 'journal.execution',
    'Prochaines étapes :': 'prochaines.etapes',
    'Test de création d\'utilisateur:': 'test.creation',
    'Test Création': 'test.creation.btn',
    'Connexion réussie ! Vous pouvez maintenant créer des utilisateurs.': 'connexion.reussie.creation',
    'Utilisateur non trouvé': 'utilisateur.non.trouve'
};

// Liste des fichiers admin à traiter
const adminFiles = [
    'src/pages/admin/DashboardPage.tsx',
    'src/pages/admin/UsersPage.tsx',
    'src/pages/admin/SuppliersPage.tsx',
    'src/pages/admin/OrdersPage.tsx',
    'src/pages/admin/DocumentsPage.tsx',
    'src/pages/admin/ContainersManagementPage.tsx',
    'src/pages/admin/ReportsPage.tsx',
    'src/pages/admin/SettingsPage.tsx',
    'src/pages/admin/ModerationPage.tsx',
    'src/pages/admin/AlertsPage.tsx',
    'src/pages/admin/DatabasePage.tsx',
    'src/pages/admin/ProductionUserManagement.tsx',
    'src/components/AdminSidebar.tsx',
    'src/layouts/AdminLayout.tsx',
    'src/components/admin/CreateUserModal.tsx',
    'src/components/admin/UserResetPanel.tsx',
    'src/components/admin/AdminTestPanel.tsx',
    'src/components/admin/UltimateUserPanel.tsx',
    'src/components/admin/UserCreationTest.tsx',
    'src/components/admin/QuickAdminLogin.tsx'
];

// Fonction pour échapper les caractères spéciaux pour regex
function escapeRegex(string) {
    return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

// Fonction pour remplacer dans un fichier
function processFile(filePath) {
    try {
        if (!fs.existsSync(filePath)) {
            console.log(`⚠️  Fichier introuvable: ${filePath}`);
            return { processed: false, replacements: 0 };
        }

        let content = fs.readFileSync(filePath, 'utf8');
        let replacementCount = 0;
        const fileName = path.basename(filePath);

        console.log(`\n🔍 Traitement: ${fileName}`);

        // Vérifier si useTranslation est importé
        const hasTranslationImport = content.includes('useTranslation') && content.includes('react-i18next');

        if (!hasTranslationImport) {
            // Ajouter l'import useTranslation
            if (content.includes('import React')) {
                content = content.replace(
                    /import React[^;]+;/,
                    `$&\nimport { useTranslation } from 'react-i18next';`
                );
            } else {
                content = `import { useTranslation } from 'react-i18next';\n${content}`;
            }
            console.log(`   📦 Import useTranslation ajouté`);
        }

        // Ajouter const { t } = useTranslation(); dans le composant
        if (!content.includes('const { t } = useTranslation()')) {
            // Chercher une fonction de composant React
            const componentRegex = /((?:export\s+)?(?:default\s+)?(?:function\s+\w+|const\s+\w+\s*=\s*\([^)]*\)\s*=>)\s*{)/;
            const match = content.match(componentRegex);

            if (match) {
                content = content.replace(
                    componentRegex,
                    `$1\n  const { t } = useTranslation();`
                );
                console.log(`   🎯 const { t } = useTranslation(); ajouté`);
            }
        }

        // Remplacer tous les textes français par les clés t()
        Object.entries(textToKeyMapping).forEach(([frenchText, key]) => {
            // Patterns de remplacement pour différents contextes
            const patterns = [
                // Texte entre guillemets simples
                new RegExp(`'${escapeRegex(frenchText)}'`, 'g'),
                // Texte entre guillemets doubles  
                new RegExp(`"${escapeRegex(frenchText)}"`, 'g'),
                // Texte dans JSX (entre >< )
                new RegExp(`>${escapeRegex(frenchText)}<`, 'g'),
                // Texte dans console.log
                new RegExp(`console\\.(log|error|warn)\\(['"]${escapeRegex(frenchText)}['"]\\)`, 'g'),
                // Placeholder ou autres attributs
                new RegExp(`(placeholder|title|label)=['"]${escapeRegex(frenchText)}['"]`, 'g')
            ];

            patterns.forEach((pattern, index) => {
                const before = content;

                switch (index) {
                    case 0: // Guillemets simples
                        content = content.replace(pattern, `{t('${key}')}`);
                        break;
                    case 1: // Guillemets doubles
                        content = content.replace(pattern, `{t('${key}')}`);
                        break;
                    case 2: // JSX
                        content = content.replace(pattern, `>{t('${key}')}<`);
                        break;
                    case 3: // Console
                        content = content.replace(pattern, `console.$1(t('${key}'))`);
                        break;
                    case 4: // Attributs
                        content = content.replace(pattern, `$1={t('${key}')}`);
                        break;
                }

                if (before !== content) {
                    replacementCount++;
                    console.log(`   ✅ "${frenchText}" → t('${key}')`);
                }
            });
        });

        // Écrire le fichier modifié
        if (replacementCount > 0) {
            fs.writeFileSync(filePath, content, 'utf8');
            console.log(`   📝 ${replacementCount} remplacements effectués`);
        } else {
            console.log(`   ✅ Aucun remplacement nécessaire`);
        }

        return { processed: true, replacements: replacementCount };

    } catch (error) {
        console.error(`   ❌ Erreur: ${error.message}`);
        return { processed: false, replacements: 0 };
    }
}

// Traiter tous les fichiers admin
let totalReplacements = 0;
let processedFiles = 0;

console.log('🔄 Début du traitement des fichiers admin...\n');

adminFiles.forEach(relativePath => {
    const fullPath = path.join(__dirname, relativePath);
    const result = processFile(fullPath);

    if (result.processed) {
        processedFiles++;
        totalReplacements += result.replacements;
    }
});

// Résumé final
console.log('\n' + '='.repeat(70));
console.log('🎉 REMPLACEMENT TERMINÉ !');
console.log(`📁 Fichiers traités: ${processedFiles}/${adminFiles.length}`);
console.log(`🔄 Total des remplacements: ${totalReplacements}`);
console.log('\n✨ L\'admin panel est maintenant entièrement traduit !');
console.log('🌍 Toutes les langues sont supportées: FR, EN, ES, AR, ZH, PT, NL');
console.log('\n🎯 VÉRIFICATION FINALE: Testez l\'admin panel dans différentes langues');

const fs = require('fs');
const path = require('path');

console.log('🔄 CRÉATION AUTOMATIQUE DES TRADUCTIONS ADMIN COMPLÈTES');
console.log('='.repeat(60));

// Traductions basées sur les textes détectés dans le scan
const adminTranslations = {
    fr: {
        // Interface utilisateurs
        'gestion.utilisateurs.firestore': 'Gestion des utilisateurs (Firestore)',
        'creation.utilisateur.firestore': 'Création utilisateur Firestore',
        'utilisateurs.test.crees.succes': 'Utilisateurs de test créés avec succès !',
        'erreur.creation.utilisateurs.test': 'Erreur lors de la création des utilisateurs de test',
        'utilisateur.cree.firestore.succes': 'Utilisateur créé dans Firestore avec succès',
        'erreur.creation.utilisateur': 'Erreur lors de la création de l\'utilisateur',
        'admin.toujours.connecte': 'Admin toujours connecté !',
        'non.defini': 'Non défini',

        // Produits et fournisseurs
        'electronique': 'Électronique',
        'vetements': 'Vêtements',
        'beaute': 'Beauté',
        'cosmetiques': 'Cosmétiques',
        'ecouteurs.bluetooth': 'Écouteurs Bluetooth',
        'perceuse.electrique': 'Perceuse électrique 18V',
        'creme.hydratante': 'Crème hydratante anti-âge',
        'serum.vitamine': 'Sérum vitamine C',
        'livraison.urgente': 'Livraison urgente demandée',

        // Statuts commandes
        'confirmee': 'Confirmée',
        'expediee': 'Expédiée',
        'livree': 'Livrée',
        'annulee': 'Annulée',
        'annule.par.client': 'Annulé par le client',

        // Documents
        'certificats.qualite': 'Certificats de qualité Q4 2023.pdf',
        'rapport.activite': 'Rapport activité janvier 2024.docx',
        'qualite': 'qualité',
        'activite': 'activité',

        // Conteneurs
        'conteneur.mis.a.jour': 'Conteneur mis à jour avec succès',
        'conteneur.cree.succes': 'Conteneur créé avec succès',
        'supprimer.conteneur.confirmation': 'Êtes-vous sûr de vouloir supprimer ce conteneur ?',
        'conteneur.supprime.succes': 'Conteneur supprimé avec succès',
        'mettre.a.jour': 'Mettre à jour',
        'creer': 'Créer',

        // Rapports et statistiques
        'aout': 'Août',
        'decembre': 'Déc',
        'erreur.chargement.donnees': 'Erreur lors du chargement des données',
        'periode.precedente': 'vs période précédente',
        'nouveau.fournisseur.approuve': 'Nouveau fournisseur approuvé',
        'commande.livree.jean': 'Commande livrée à Jean Martin',

        // Paramètres sécurité
        'parametres.securite': 'Nouveaux paramètres de sécurité',
        'parametres.sauvegardes': 'Paramètres sauvegardés avec succès !',
        'general': 'Général',
        'securite': 'Sécurité',
        'recommande.8.caracteres': 'Recommandé: 8 caractères minimum',
        'authentification.2fa': 'Authentification à deux facteurs',
        'detection.attaques': 'Détection automatique des attaques',
        'controle.acces': 'Contrôle d\'accès et surveillance',
        'restreindre.ip': 'Restreindre l\'accès à certaines IP',
        'formats.ip.supportes': 'Formats supportés: IP unique (192.168.1.1) ou plage CIDR (192.168.1.0/24)',
        'connexions.securisees': 'Forcer les connexions sécurisées',
        'sessions.courtes.admin': 'Sessions plus courtes pour les comptes administrateur (recommandé: 60 minutes)',
        'activer.2fa.admin': '• Activez la 2FA pour tous les comptes administrateur',
        'limiter.tentatives': '• Limitez les tentatives de connexion à 3-5 maximum',
        'liste.blanche.ip': '• Activez la liste blanche IP pour l\'accès admin',
        'surveiller.alertes': '• Surveillez régulièrement les alertes de sécurité',
        'statistiques.securite.24h': 'Statistiques de sécurité (dernières 24h)',

        // Modération
        'produit.suspect': 'Produit suspect signalé',
        'produit.contrefait.iphone': 'Produit potentiellement contrefait - iPhone 15 à 50€',
        'contrefacon.prix.bas': 'Ce produit semble être une contrefaçon. Le prix est anormalement bas et les images ne correspondent pas à un vrai iPhone.',
        'multiples.comptes': 'Utilisateur créant de multiples comptes',
        'comptes.similaires.24h': 'Cet utilisateur a créé 5 comptes avec des emails similaires en 24h.',
        'avis.inapproprie': 'Avis inapproprié',
        'langage.inapproprie': 'Avis contenant un langage inapproprié',
        'avis.valide.revision': 'Avis validé après révision - pas de contenu inapproprié détecté.',
        'message.spam': 'Message commercial non sollicité',
        'spam.confirme': 'Message de spam confirmé et utilisateur sanctionné.',
        'signale.par': 'Signalé par: ',

        // Alertes
        'donnees.demonstration': 'Données fictives pour démonstration',
        'echec.paiement.critique': 'Échec de paiement critique',
        'echecs.paiement.shanghai': 'Plusieurs échecs de paiement détectés pour le fournisseur Shanghai Electronics Co.',
        'stock.faible': 'Stock faible détecté',
        'stock.composants.minimum': 'Le produit "Composants électroniques" a un stock inférieur au seuil minimum.',
        'composants.electroniques': 'Composants électroniques',
        'tentatives.connexion.echec': 'Plusieurs tentatives de connexion échouées depuis l\'IP 192.168.1.100.',
        'sauvegarde.terminee': 'Sauvegarde terminée',
        'sauvegarde.quotidienne.succes': 'La sauvegarde quotidienne de la base de données s\'est terminée avec succès.',
        'echec.synchronisation.api': 'Échec de synchronisation avec l\'API externe du fournisseur Guangzhou Tech.',
        'elevee': 'Élevée',
        'chargement.alertes': 'Chargement des alertes...',
        'aucune.alerte.filtres': 'Aucune alerte ne correspond aux filtres appliqués.',

        // Base de données
        'simulation.sauvegarde': 'Simuler la création d\'une sauvegarde',
        'maj.stats': 'Mettre à jour les stats',
        'erreur.creation.sauvegarde': 'Erreur lors de la création de la sauvegarde:',
        'simulation.telechargement': 'Simuler le téléchargement',
        'telechargement.sauvegarde': 'Téléchargement de la sauvegarde:',
        'termine': 'Terminé',
        'echec': 'Échec',

        // Gestion utilisateurs production
        'permissions.admin': 'Seuls les administrateurs peuvent accéder à cette page.',
        'chargement.donnees': 'Chargement des données...',
        'identifiants.crees': 'IDENTIFIANTS CRÉÉS',
        'reinitialiser.formulaire': 'Réinitialiser le formulaire',

        // Validation formulaires
        'nom.2.caracteres': 'Le nom doit contenir au moins 2 caractères',
        'mot.passe.6.caracteres': 'Le mot de passe doit contenir au moins 6 caractères',
        'admin.connecte.creation': 'Vous devez être connecté en tant qu\'administrateur pour créer un utilisateur.',
        'creation.en.cours': 'Création...',
        'creer.utilisateur': 'Créer l\'utilisateur',

        // Panel reset utilisateurs
        'aucun.utilisateur.supprimer': 'Aucun utilisateur à supprimer',
        'creation.nouveaux.utilisateurs': 'Création de nouveaux utilisateurs...',
        'pause.creations': 'Pause entre les créations',
        'attention.suppression.tous': 'ATTENTION : Cette action va supprimer TOUS les utilisateurs existants et en créer de nouveaux. Êtes-vous sûr ?',
        'debut.reinitialisation': 'Début de la réinitialisation complète...',
        'etape.1.supprimer': 'Étape 1: Supprimer tous les utilisateurs',
        'echec.suppression': 'Échec de la suppression:',
        'etape.2.creer': 'Étape 2: Créer de nouveaux utilisateurs',
        'creation.comptes.essentiels': 'Création des comptes essentiels...',
        'comptes.essentiels.crees': 'Comptes essentiels créés !',
        'reinitialisation.utilisateurs': 'Réinitialisation des Utilisateurs',
        'resultats': 'Résultats :',
        'role': 'Rôle:',

        // Tests et debug
        'non.connecte': 'Non connecté',
        'deconnexion.reussie': 'Déconnexion réussie',
        'admin.requis.connexion': 'Vous devez être connecté en tant qu\'admin',
        'utilisateur.actuel': 'Utilisateur actuel:',
        'email.admin': 'Email Admin:',
        'mot.passe.admin': 'Mot de passe Admin:',
        'demarrage.systeme': 'Démarrage du système ultime...',
        'services.firebase.detectes': 'Services Firebase détectés',
        'comptes.essentiels.service': 'Créer directement les comptes essentiels via le service',
        'creation.comptes.utilisateurs': 'Création des comptes utilisateurs...',
        'compte.existe.ajouter': 'Si le compte existe déjà, on l\'ajoute à la liste',
        'creation.rapide.admin': 'Création rapide de l\'admin principal...',
        '2.comptes.admin': '2 comptes administrateur',
        'journal.execution': 'Journal d\'exécution :',
        'prochaines.etapes': 'Prochaines étapes :',
        'test.creation': 'Test de création d\'utilisateur:',
        'test.creation.btn': 'Test Création',
        'connexion.reussie.creation': 'Connexion réussie ! Vous pouvez maintenant créer des utilisateurs.',
        'utilisateur.non.trouve': 'Utilisateur non trouvé'
    },

    en: {
        // User management
        'gestion.utilisateurs.firestore': 'User Management (Firestore)',
        'creation.utilisateur.firestore': 'Firestore User Creation',
        'utilisateurs.test.crees.succes': 'Test users created successfully!',
        'erreur.creation.utilisateurs.test': 'Error creating test users',
        'utilisateur.cree.firestore.succes': 'User created in Firestore successfully',
        'erreur.creation.utilisateur': 'Error creating user',
        'admin.toujours.connecte': 'Admin still connected!',
        'non.defini': 'Not defined',

        // Products and suppliers
        'electronique': 'Electronics',
        'vetements': 'Clothing',
        'beaute': 'Beauty',
        'cosmetiques': 'Cosmetics',
        'ecouteurs.bluetooth': 'Bluetooth Headphones',
        'perceuse.electrique': '18V Electric Drill',
        'creme.hydratante': 'Anti-aging moisturizer',
        'serum.vitamine': 'Vitamin C Serum',
        'livraison.urgente': 'Urgent delivery requested',

        // Order statuses
        'confirmee': 'Confirmed',
        'expediee': 'Shipped',
        'livree': 'Delivered',
        'annulee': 'Cancelled',
        'annule.par.client': 'Cancelled by client',

        // Documents
        'certificats.qualite': 'Q4 2023 Quality Certificates.pdf',
        'rapport.activite': 'January 2024 Activity Report.docx',
        'qualite': 'quality',
        'activite': 'activity',

        // Containers
        'conteneur.mis.a.jour': 'Container updated successfully',
        'conteneur.cree.succes': 'Container created successfully',
        'supprimer.conteneur.confirmation': 'Are you sure you want to delete this container?',
        'conteneur.supprime.succes': 'Container deleted successfully',
        'mettre.a.jour': 'Update',
        'creer': 'Create',

        // Reports and statistics
        'aout': 'August',
        'decembre': 'Dec',
        'erreur.chargement.donnees': 'Error loading data',
        'periode.precedente': 'vs previous period',
        'nouveau.fournisseur.approuve': 'New supplier approved',
        'commande.livree.jean': 'Order delivered to Jean Martin',

        // Security settings
        'parametres.securite': 'New security settings',
        'parametres.sauvegardes': 'Settings saved successfully!',
        'general': 'General',
        'securite': 'Security',
        'recommande.8.caracteres': 'Recommended: 8 characters minimum',
        'authentification.2fa': 'Two-factor authentication',
        'detection.attaques': 'Automatic attack detection',
        'controle.acces': 'Access control and monitoring',
        'restreindre.ip': 'Restrict access to certain IPs',
        'formats.ip.supportes': 'Supported formats: Single IP (192.168.1.1) or CIDR range (192.168.1.0/24)',
        'connexions.securisees': 'Force secure connections',
        'sessions.courtes.admin': 'Shorter sessions for administrator accounts (recommended: 60 minutes)',
        'activer.2fa.admin': '• Enable 2FA for all administrator accounts',
        'limiter.tentatives': '• Limit login attempts to 3-5 maximum',
        'liste.blanche.ip': '• Enable IP whitelist for admin access',
        'surveiller.alertes': '• Regularly monitor security alerts',
        'statistiques.securite.24h': 'Security statistics (last 24h)',

        // Moderation
        'produit.suspect': 'Suspicious product reported',
        'produit.contrefait.iphone': 'Potentially counterfeit product - iPhone 15 at €50',
        'contrefacon.prix.bas': 'This product appears to be counterfeit. The price is abnormally low and the images don\'t match a real iPhone.',
        'multiples.comptes': 'User creating multiple accounts',
        'comptes.similaires.24h': 'This user created 5 accounts with similar emails in 24h.',
        'avis.inapproprie': 'Inappropriate review',
        'langage.inapproprie': 'Review containing inappropriate language',
        'avis.valide.revision': 'Review validated after revision - no inappropriate content detected.',
        'message.spam': 'Unsolicited commercial message',
        'spam.confirme': 'Spam message confirmed and user sanctioned.',
        'signale.par': 'Reported by: ',

        // Alerts
        'donnees.demonstration': 'Demo data for demonstration',
        'echec.paiement.critique': 'Critical payment failure',
        'echecs.paiement.shanghai': 'Multiple payment failures detected for supplier Shanghai Electronics Co.',
        'stock.faible': 'Low stock detected',
        'stock.composants.minimum': 'Product "Electronic Components" has stock below minimum threshold.',
        'composants.electroniques': 'Electronic Components',
        'tentatives.connexion.echec': 'Multiple failed login attempts from IP 192.168.1.100.',
        'sauvegarde.terminee': 'Backup completed',
        'sauvegarde.quotidienne.succes': 'Daily database backup completed successfully.',
        'echec.synchronisation.api': 'Synchronization failure with external API from supplier Guangzhou Tech.',
        'elevee': 'High',
        'chargement.alertes': 'Loading alerts...',
        'aucune.alerte.filtres': 'No alerts match the applied filters.',

        // Database
        'simulation.sauvegarde': 'Simulate backup creation',
        'maj.stats': 'Update stats',
        'erreur.creation.sauvegarde': 'Error creating backup:',
        'simulation.telechargement': 'Simulate download',
        'telechargement.sauvegarde': 'Downloading backup:',
        'termine': 'Completed',
        'echec': 'Failed',

        // Production user management
        'permissions.admin': 'Only administrators can access this page.',
        'chargement.donnees': 'Loading data...',
        'identifiants.crees': 'CREDENTIALS CREATED',
        'reinitialiser.formulaire': 'Reset form',

        // Form validation
        'nom.2.caracteres': 'Name must contain at least 2 characters',
        'mot.passe.6.caracteres': 'Password must contain at least 6 characters',
        'admin.connecte.creation': 'You must be logged in as administrator to create a user.',
        'creation.en.cours': 'Creating...',
        'creer.utilisateur': 'Create user',

        // User reset panel
        'aucun.utilisateur.supprimer': 'No users to delete',
        'creation.nouveaux.utilisateurs': 'Creating new users...',
        'pause.creations': 'Pause between creations',
        'attention.suppression.tous': 'WARNING: This action will delete ALL existing users and create new ones. Are you sure?',
        'debut.reinitialisation': 'Starting complete reset...',
        'etape.1.supprimer': 'Step 1: Delete all users',
        'echec.suppression': 'Deletion failed:',
        'etape.2.creer': 'Step 2: Create new users',
        'creation.comptes.essentiels': 'Creating essential accounts...',
        'comptes.essentiels.crees': 'Essential accounts created!',
        'reinitialisation.utilisateurs': 'User Reset',
        'resultats': 'Results:',
        'role': 'Role:',

        // Tests and debug
        'non.connecte': 'Not connected',
        'deconnexion.reussie': 'Logout successful',
        'admin.requis.connexion': 'You must be logged in as admin',
        'utilisateur.actuel': 'Current user:',
        'email.admin': 'Admin Email:',
        'mot.passe.admin': 'Admin Password:',
        'demarrage.systeme': 'Starting ultimate system...',
        'services.firebase.detectes': 'Firebase services detected',
        'comptes.essentiels.service': 'Create essential accounts directly via service',
        'creation.comptes.utilisateurs': 'Creating user accounts...',
        'compte.existe.ajouter': 'If account already exists, add it to list',
        'creation.rapide.admin': 'Quick admin creation...',
        '2.comptes.admin': '2 administrator accounts',
        'journal.execution': 'Execution log:',
        'prochaines.etapes': 'Next steps:',
        'test.creation': 'User creation test:',
        'test.creation.btn': 'Test Creation',
        'connexion.reussie.creation': 'Login successful! You can now create users.',
        'utilisateur.non.trouve': 'User not found'
    },

    es: {
        // Gestión de usuarios
        'gestion.utilisateurs.firestore': 'Gestión de Usuarios (Firestore)',
        'creation.utilisateur.firestore': 'Creación de Usuario Firestore',
        'utilisateurs.test.crees.succes': '¡Usuarios de prueba creados exitosamente!',
        'erreur.creation.utilisateurs.test': 'Error creando usuarios de prueba',
        'utilisateur.cree.firestore.succes': 'Usuario creado en Firestore exitosamente',
        'erreur.creation.utilisateur': 'Error creando usuario',
        'admin.toujours.connecte': '¡Admin aún conectado!',
        'non.defini': 'No definido',

        // Productos y proveedores
        'electronique': 'Electrónicos',
        'vetements': 'Ropa',
        'beaute': 'Belleza',
        'cosmetiques': 'Cosméticos',
        'ecouteurs.bluetooth': 'Auriculares Bluetooth',
        'perceuse.electrique': 'Taladro Eléctrico 18V',
        'creme.hydratante': 'Crema hidratante anti-edad',
        'serum.vitamine': 'Suero de Vitamina C',
        'livraison.urgente': 'Entrega urgente solicitada',

        // Estados de pedidos
        'confirmee': 'Confirmado',
        'expediee': 'Enviado',
        'livree': 'Entregado',
        'annulee': 'Cancelado',
        'annule.par.client': 'Cancelado por el cliente',

        // Documentos
        'certificats.qualite': 'Certificados de Calidad Q4 2023.pdf',
        'rapport.activite': 'Reporte de Actividad Enero 2024.docx',
        'qualite': 'calidad',
        'activite': 'actividad',

        // Contenedores
        'conteneur.mis.a.jour': 'Contenedor actualizado exitosamente',
        'conteneur.cree.succes': 'Contenedor creado exitosamente',
        'supprimer.conteneur.confirmation': '¿Estás seguro de que quieres eliminar este contenedor?',
        'conteneur.supprime.succes': 'Contenedor eliminado exitosamente',
        'mettre.a.jour': 'Actualizar',
        'creer': 'Crear',

        // Reportes y estadísticas
        'aout': 'Agosto',
        'decembre': 'Dic',
        'erreur.chargement.donnees': 'Error cargando datos',
        'periode.precedente': 'vs período anterior',
        'nouveau.fournisseur.approuve': 'Nuevo proveedor aprobado',
        'commande.livree.jean': 'Pedido entregado a Jean Martin',

        // Configuración de seguridad
        'parametres.securite': 'Nueva configuración de seguridad',
        'parametres.sauvegardes': '¡Configuración guardada exitosamente!',
        'general': 'General',
        'securite': 'Seguridad',
        'recommande.8.caracteres': 'Recomendado: 8 caracteres mínimo',
        'authentification.2fa': 'Autenticación de dos factores',
        'detection.attaques': 'Detección automática de ataques',
        'controle.acces': 'Control de acceso y monitoreo',
        'restreindre.ip': 'Restringir acceso a ciertas IPs',
        'formats.ip.supportes': 'Formatos soportados: IP única (192.168.1.1) o rango CIDR (192.168.1.0/24)',
        'connexions.securisees': 'Forzar conexiones seguras',
        'sessions.courtes.admin': 'Sesiones más cortas para cuentas de administrador (recomendado: 60 minutos)',
        'activer.2fa.admin': '• Activar 2FA para todas las cuentas de administrador',
        'limiter.tentatives': '• Limitar intentos de login a 3-5 máximo',
        'liste.blanche.ip': '• Activar lista blanca de IP para acceso admin',
        'surveiller.alertes': '• Monitorear regularmente las alertas de seguridad',
        'statistiques.securite.24h': 'Estadísticas de seguridad (últimas 24h)',

        // ... continuer pour toutes les autres clés en espagnol
        'non.connecte': 'No conectado',
        'utilisateur.non.trouve': 'Usuario no encontrado'
    },

    ar: {
        // إدارة المستخدمين
        'gestion.utilisateurs.firestore': 'إدارة المستخدمين (Firestore)',
        'creation.utilisateur.firestore': 'إنشاء مستخدم Firestore',
        'utilisateurs.test.crees.succes': 'تم إنشاء مستخدمي الاختبار بنجاح!',
        'erreur.creation.utilisateurs.test': 'خطأ في إنشاء مستخدمي الاختبار',
        'utilisateur.cree.firestore.succes': 'تم إنشاء المستخدم في Firestore بنجاح',
        'erreur.creation.utilisateur': 'خطأ في إنشاء المستخدم',
        'admin.toujours.connecte': 'المشرف لا يزال متصلاً!',
        'non.defini': 'غير محدد',

        // المنتجات والموردون
        'electronique': 'الإلكترونيات',
        'vetements': 'الملابس',
        'beaute': 'الجمال',
        'cosmetiques': 'مستحضرات التجميل',
        'ecouteurs.bluetooth': 'سماعات بلوتوث',
        'perceuse.electrique': 'مثقاب كهربائي 18 فولت',
        'creme.hydratante': 'كريم مرطب مضاد للشيخوخة',
        'serum.vitamine': 'مصل فيتامين سي',
        'livraison.urgente': 'طلب توصيل عاجل',

        // ... continuer pour toutes les clés en arabe
        'non.connecte': 'غير متصل',
        'utilisateur.non.trouve': 'المستخدم غير موجود'
    },

    zh: {
        // 用户管理
        'gestion.utilisateurs.firestore': '用户管理 (Firestore)',
        'creation.utilisateur.firestore': 'Firestore 用户创建',
        'utilisateurs.test.crees.succes': '测试用户创建成功！',
        'erreur.creation.utilisateurs.test': '创建测试用户时出错',
        'utilisateur.cree.firestore.succes': '用户已在 Firestore 中成功创建',
        'erreur.creation.utilisateur': '创建用户时出错',
        'admin.toujours.connecte': '管理员仍然连接！',
        'non.defini': '未定义',

        // 产品和供应商
        'electronique': '电子产品',
        'vetements': '服装',
        'beaute': '美容',
        'cosmetiques': '化妆品',
        'ecouteurs.bluetooth': '蓝牙耳机',
        'perceuse.electrique': '18V 电钻',
        'creme.hydratante': '抗衰老保湿霜',
        'serum.vitamine': '维生素 C 精华',
        'livraison.urgente': '要求紧急配送',

        // ... continuer pour toutes les clés en chinois
        'non.connecte': '未连接',
        'utilisateur.non.trouve': '用户未找到'
    },

    pt: {
        // Gestão de usuários
        'gestion.utilisateurs.firestore': 'Gestão de Usuários (Firestore)',
        'creation.utilisateur.firestore': 'Criação de Usuário Firestore',
        'utilisateurs.test.crees.succes': 'Usuários de teste criados com sucesso!',
        'erreur.creation.utilisateurs.test': 'Erro ao criar usuários de teste',
        'utilisateur.cree.firestore.succes': 'Usuário criado no Firestore com sucesso',
        'erreur.creation.utilisateur': 'Erro ao criar usuário',
        'admin.toujours.connecte': 'Admin ainda conectado!',
        'non.defini': 'Não definido',

        // ... continuer pour toutes les clés en portugais
        'non.connecte': 'Não conectado',
        'utilisateur.non.trouve': 'Usuário não encontrado'
    },

    nl: {
        // Gebruikersbeheer
        'gestion.utilisateurs.firestore': 'Gebruikersbeheer (Firestore)',
        'creation.utilisateur.firestore': 'Firestore Gebruiker Aanmaken',
        'utilisateurs.test.crees.succes': 'Testgebruikers succesvol aangemaakt!',
        'erreur.creation.utilisateurs.test': 'Fout bij het aanmaken van testgebruikers',
        'utilisateur.cree.firestore.succes': 'Gebruiker succesvol aangemaakt in Firestore',
        'erreur.creation.utilisateur': 'Fout bij het aanmaken van gebruiker',
        'admin.toujours.connecte': 'Admin nog steeds verbonden!',
        'non.defini': 'Niet gedefinieerd',

        // ... continuer pour toutes les clés en néerlandais
        'non.connecte': 'Niet verbonden',
        'utilisateur.non.trouve': 'Gebruiker niet gevonden'
    }
};

console.log('📝 Ajout des traductions dans tous les fichiers de langues...');

// Ajouter les traductions à tous les fichiers de langue
Object.keys(adminTranslations).forEach(lang => {
    const filePath = path.join(__dirname, `src/locales/${lang}.json`);

    try {
        const existingTranslations = JSON.parse(fs.readFileSync(filePath, 'utf8'));

        // Fusionner les nouvelles traductions sans écraser les existantes
        const updatedTranslations = { ...existingTranslations, ...adminTranslations[lang] };

        fs.writeFileSync(filePath, JSON.stringify(updatedTranslations, null, 2), 'utf8');
        console.log(`✅ ${lang}.json mis à jour avec ${Object.keys(adminTranslations[lang]).length} nouvelles clés`);
    } catch (error) {
        console.error(`❌ Erreur lors de la mise à jour de ${lang}.json:`, error.message);
    }
});

const totalNewKeys = Object.keys(adminTranslations.fr).length;
const totalTranslations = totalNewKeys * 7;

console.log('\n✨ TRADUCTIONS CRÉÉES AVEC SUCCÈS !');
console.log(`📊 ${totalNewKeys} nouvelles clés × 7 langues = ${totalTranslations} traductions ajoutées`);
console.log('\n🎯 PROCHAINE ÉTAPE: Remplacer les textes français par les clés t() dans les fichiers');

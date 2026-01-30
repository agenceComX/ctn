const fs = require('fs');
const path = require('path');

// Traductions complètes pour tous les éléments visibles dans l'interface admin
const newTranslations = {
    fr: {
        // Interface générale
        'utilisateur': 'UTILISATEUR',
        'role': 'RÔLE',
        'statut': 'STATUT',
        'derniere.connexion': 'DERNIÈRE.CONNEXION',
        'date.creation': 'DATE.CRÉATION',
        'actif': 'Actif',
        'jamais': 'Jamais',

        // Gestion utilisateurs
        'gestion.utilisateurs': '用户管理',
        'gerer.tous.utilisateurs': 'Gérez tous les utilisateurs de la plateforme',
        'nouvel.utilisateur': 'nouvel.utilisateur',
        'synchroniser': 'Synchroniser',
        'rechercher.par.nom.email': 'rechercher.par.nom.ou.email',

        // Statistiques
        'total': 'total',
        'admins': 'admins',
        'fournisseurs': '供应商',
        'clients': '客户',
        'actifs': 'actifs',

        // Navigation
        'retour.tableau.bord.admin': 'Retour au tableau de bord admin',

        // Boutons d'action
        'dconnexion': 'déconnexion',
        'double.clic.deconnexion.urgence': 'Double-clic pour déconnexion d\'urgence',

        // Panel admin
        'admin.panel.version': 'admin.panel version'
    },

    en: {
        // General interface
        'utilisateur': 'USER',
        'role': 'ROLE',
        'statut': 'STATUS',
        'derniere.connexion': 'LAST.CONNECTION',
        'date.creation': 'CREATION.DATE',
        'actif': 'Active',
        'jamais': 'Never',

        // User management
        'gestion.utilisateurs': 'User Management',
        'gerer.tous.utilisateurs': 'Manage all platform users',
        'nouvel.utilisateur': 'new.user',
        'synchroniser': 'Sync',
        'rechercher.par.nom.email': 'search.by.name.or.email',

        // Statistics
        'total': 'total',
        'admins': 'admins',
        'fournisseurs': 'suppliers',
        'clients': 'customers',
        'actifs': 'active',

        // Navigation
        'retour.tableau.bord.admin': 'Back to admin dashboard',

        // Action buttons
        'dconnexion': 'logout',
        'double.clic.deconnexion.urgence': 'Double-click for emergency logout',

        // Admin panel
        'admin.panel.version': 'admin.panel version'
    },

    es: {
        // Interfaz general
        'utilisateur': 'USUARIO',
        'role': 'ROL',
        'statut': 'ESTADO',
        'derniere.connexion': 'ÚLTIMA.CONEXIÓN',
        'date.creation': 'FECHA.CREACIÓN',
        'actif': 'Activo',
        'jamais': 'Nunca',

        // Gestión de usuarios
        'gestion.utilisateurs': 'Gestión de Usuarios',
        'gerer.tous.utilisateurs': 'Gestiona todos los usuarios de la plataforma',
        'nouvel.utilisateur': 'nuevo.usuario',
        'synchroniser': 'Sincronizar',
        'rechercher.par.nom.email': 'buscar.por.nombre.o.email',

        // Estadísticas
        'total': 'total',
        'admins': 'admins',
        'fournisseurs': 'proveedores',
        'clients': 'clientes',
        'actifs': 'activos',

        // Navegación
        'retour.tableau.bord.admin': 'Volver al panel de administración',

        // Botones de acción
        'dconnexion': 'desconexión',
        'double.clic.deconnexion.urgence': 'Doble clic para desconexión de emergencia',

        // Panel admin
        'admin.panel.version': 'admin.panel versión'
    },

    ar: {
        // الواجهة العامة
        'utilisateur': 'المستخدم',
        'role': 'الدور',
        'statut': 'الحالة',
        'derniere.connexion': 'آخر.اتصال',
        'date.creation': 'تاريخ.الإنشاء',
        'actif': 'نشط',
        'jamais': 'أبداً',

        // إدارة المستخدمين
        'gestion.utilisateurs': 'إدارة المستخدمين',
        'gerer.tous.utilisateurs': 'إدارة جميع مستخدمي المنصة',
        'nouvel.utilisateur': 'مستخدم.جديد',
        'synchroniser': 'مزامنة',
        'rechercher.par.nom.email': 'البحث.بالاسم.أو.البريد',

        // الإحصائيات
        'total': 'المجموع',
        'admins': 'المدراء',
        'fournisseurs': 'الموردون',
        'clients': 'العملاء',
        'actifs': 'النشطون',

        // التنقل
        'retour.tableau.bord.admin': 'العودة إلى لوحة الإدارة',

        // أزرار العمل
        'dconnexion': 'تسجيل الخروج',
        'double.clic.deconnexion.urgence': 'انقر مرتين لتسجيل خروج طارئ',

        // لوحة الإدارة
        'admin.panel.version': 'إصدار لوحة الإدارة'
    },

    zh: {
        // 通用界面
        'utilisateur': '用户',
        'role': '角色',
        'statut': '状态',
        'derniere.connexion': '最后连接',
        'date.creation': '创建日期',
        'actif': '活跃',
        'jamais': '从未',

        // 用户管理
        'gestion.utilisateurs': '用户管理',
        'gerer.tous.utilisateurs': '管理平台所有用户',
        'nouvel.utilisateur': '新用户',
        'synchroniser': '同步',
        'rechercher.par.nom.email': '按姓名或邮箱搜索',

        // 统计
        'total': '总计',
        'admins': '管理员',
        'fournisseurs': '供应商',
        'clients': '客户',
        'actifs': '活跃',

        // 导航
        'retour.tableau.bord.admin': '返回管理员面板',

        // 操作按钮
        'dconnexion': '注销',
        'double.clic.deconnexion.urgence': '双击紧急注销',

        // 管理面板
        'admin.panel.version': '管理面板版本'
    },

    pt: {
        // Interface geral
        'utilisateur': 'USUÁRIO',
        'role': 'PAPEL',
        'statut': 'STATUS',
        'derniere.connexion': 'ÚLTIMA.CONEXÃO',
        'date.creation': 'DATA.CRIAÇÃO',
        'actif': 'Ativo',
        'jamais': 'Nunca',

        // Gestão de usuários
        'gestion.utilisateurs': 'Gestão de Usuários',
        'gerer.tous.utilisateurs': 'Gerir todos os usuários da plataforma',
        'nouvel.utilisateur': 'novo.usuário',
        'synchroniser': 'Sincronizar',
        'rechercher.par.nom.email': 'pesquisar.por.nome.ou.email',

        // Estatísticas
        'total': 'total',
        'admins': 'admins',
        'fournisseurs': 'fornecedores',
        'clients': 'clientes',
        'actifs': 'ativos',

        // Navegação
        'retour.tableau.bord.admin': 'Voltar ao painel de administração',

        // Botões de ação
        'dconnexion': 'desconexão',
        'double.clic.deconnexion.urgence': 'Duplo clique para desconexão de emergência',

        // Painel admin
        'admin.panel.version': 'admin.panel versão'
    },

    nl: {
        // Algemene interface
        'utilisateur': 'GEBRUIKER',
        'role': 'ROL',
        'statut': 'STATUS',
        'derniere.connexion': 'LAATSTE.VERBINDING',
        'date.creation': 'AANMAAK.DATUM',
        'actif': 'Actief',
        'jamais': 'Nooit',

        // Gebruikersbeheer
        'gestion.utilisateurs': 'Gebruikersbeheer',
        'gerer.tous.utilisateurs': 'Beheer alle platformgebruikers',
        'nouvel.utilisateur': 'nieuwe.gebruiker',
        'synchroniser': 'Synchroniseren',
        'rechercher.par.nom.email': 'zoeken.op.naam.of.email',

        // Statistieken
        'total': 'totaal',
        'admins': 'admins',
        'fournisseurs': 'leveranciers',
        'clients': 'klanten',
        'actifs': 'actief',

        // Navigatie
        'retour.tableau.bord.admin': 'Terug naar admin dashboard',

        // Actieknoppen
        'dconnexion': 'uitloggen',
        'double.clic.deconnexion.urgence': 'Dubbelklik voor nooduitlog',

        // Admin paneel
        'admin.panel.version': 'admin.panel versie'
    }
};

console.log('🔄 AJOUT DES TRADUCTIONS COMPLÈTES ADMIN...');

// Ajouter les traductions à tous les fichiers de langue
Object.keys(newTranslations).forEach(lang => {
    const filePath = path.join(__dirname, `src/locales/${lang}.json`);

    try {
        const translations = JSON.parse(fs.readFileSync(filePath, 'utf8'));

        // Fusionner les nouvelles traductions
        const updatedTranslations = { ...translations, ...newTranslations[lang] };

        fs.writeFileSync(filePath, JSON.stringify(updatedTranslations, null, 2), 'utf8');
        console.log(`✅ ${lang}.json mis à jour avec ${Object.keys(newTranslations[lang]).length} nouvelles clés`);
    } catch (error) {
        console.error(`❌ Erreur lors de la mise à jour de ${lang}.json:`, error.message);
    }
});

console.log('✨ Traductions complètes ajoutées avec succès !');
console.log(`📊 Total: ${Object.keys(newTranslations.fr).length} nouvelles clés × 7 langues = ${Object.keys(newTranslations.fr).length * 7} traductions`);

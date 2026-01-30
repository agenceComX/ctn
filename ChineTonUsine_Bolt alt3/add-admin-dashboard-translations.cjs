const fs = require('fs');
const path = require('path');

// Nouvelles traductions pour le tableau de bord admin
const adminTranslations = {
    fr: {
        'erreur.chargement.utilisateurs': 'Erreur lors du chargement des utilisateurs',
        'utilisateur.cree.succes': 'Utilisateur {{email}} créé avec succès',
        'erreur.creation.utilisateur': 'Erreur lors de la création de l\'utilisateur',
        'utilisateur.supprime.succes': 'Utilisateur {{email}} supprimé avec succès',
        'erreur.suppression.utilisateur': 'Erreur lors de la suppression de l\'utilisateur',
        'erreur.mise.a.jour.utilisateur': 'Erreur lors de la mise à jour de l\'utilisateur',
        'utilisateur.mis.a.jour.succes': 'Utilisateur mis à jour avec succès',
        'utilisateurs.trouves': 'utilisateur(s) trouvé(s)',
        'chargement.utilisateurs': 'Chargement des utilisateurs...',
        'aucun.utilisateur.trouve': 'Aucun utilisateur trouvé.',
        'modifier.utilisateur': 'Modifier l\'utilisateur',
        'confirmer.suppression.utilisateur': 'Êtes-vous sûr de vouloir supprimer l\'utilisateur',
        'action.irreversible': 'Cette action est irréversible.',
        'tableau.de.bord.admin': 'Tableau de bord Admin',
        'vue.ensemble': 'Vue d\'ensemble',
        'gestion.des.utilisateurs': 'Gestion des utilisateurs',
        'parametres': 'Paramètres',
        'statistiques': 'Statistiques',
        'utilisateurs.totaux': 'Utilisateurs totaux',
        'ajouter.un.utilisateur': 'Ajouter un utilisateur',
        'ajouter.un.nouvel.utilisateur': 'Ajouter un nouvel utilisateur',
        'utilisateurs': 'Utilisateurs'
    },
    en: {
        'erreur.chargement.utilisateurs': 'Error loading users',
        'utilisateur.cree.succes': 'User {{email}} created successfully',
        'erreur.creation.utilisateur': 'Error creating user',
        'utilisateur.supprime.succes': 'User {{email}} deleted successfully',
        'erreur.suppression.utilisateur': 'Error deleting user',
        'erreur.mise.a.jour.utilisateur': 'Error updating user',
        'utilisateur.mis.a.jour.succes': 'User updated successfully',
        'utilisateurs.trouves': 'user(s) found',
        'chargement.utilisateurs': 'Loading users...',
        'aucun.utilisateur.trouve': 'No users found.',
        'modifier.utilisateur': 'Edit user',
        'confirmer.suppression.utilisateur': 'Are you sure you want to delete the user',
        'action.irreversible': 'This action is irreversible.',
        'tableau.de.bord.admin': 'Admin Dashboard',
        'vue.ensemble': 'Overview',
        'gestion.des.utilisateurs': 'User Management',
        'parametres': 'Settings',
        'statistiques': 'Statistics',
        'utilisateurs.totaux': 'Total Users',
        'ajouter.un.utilisateur': 'Add User',
        'ajouter.un.nouvel.utilisateur': 'Add New User',
        'utilisateurs': 'Users'
    },
    es: {
        'erreur.chargement.utilisateurs': 'Error al cargar usuarios',
        'utilisateur.cree.succes': 'Usuario {{email}} creado exitosamente',
        'erreur.creation.utilisateur': 'Error al crear usuario',
        'utilisateur.supprime.succes': 'Usuario {{email}} eliminado exitosamente',
        'erreur.suppression.utilisateur': 'Error al eliminar usuario',
        'erreur.mise.a.jour.utilisateur': 'Error al actualizar usuario',
        'utilisateur.mis.a.jour.succes': 'Usuario actualizado exitosamente',
        'utilisateurs.trouves': 'usuario(s) encontrado(s)',
        'chargement.utilisateurs': 'Cargando usuarios...',
        'aucun.utilisateur.trouve': 'No se encontraron usuarios.',
        'modifier.utilisateur': 'Editar usuario',
        'confirmer.suppression.utilisateur': '¿Está seguro de que desea eliminar el usuario',
        'action.irreversible': 'Esta acción es irreversible.',
        'tableau.de.bord.admin': 'Panel de Administración',
        'vue.ensemble': 'Resumen',
        'gestion.des.utilisateurs': 'Gestión de Usuarios',
        'parametres': 'Configuración',
        'statistiques': 'Estadísticas',
        'utilisateurs.totaux': 'Usuarios Totales',
        'ajouter.un.utilisateur': 'Agregar Usuario',
        'ajouter.un.nouvel.utilisateur': 'Agregar Nuevo Usuario',
        'utilisateurs': 'Usuarios'
    },
    ar: {
        'erreur.chargement.utilisateurs': 'خطأ في تحميل المستخدمين',
        'utilisateur.cree.succes': 'تم إنشاء المستخدم {{email}} بنجاح',
        'erreur.creation.utilisateur': 'خطأ في إنشاء المستخدم',
        'utilisateur.supprime.succes': 'تم حذف المستخدم {{email}} بنجاح',
        'erreur.suppression.utilisateur': 'خطأ في حذف المستخدم',
        'erreur.mise.a.jour.utilisateur': 'خطأ في تحديث المستخدم',
        'utilisateur.mis.a.jour.succes': 'تم تحديث المستخدم بنجاح',
        'utilisateurs.trouves': 'مستخدم (مستخدمون) تم العثور عليه',
        'chargement.utilisateurs': 'جار تحميل المستخدمين...',
        'aucun.utilisateur.trouve': 'لم يتم العثور على مستخدمين.',
        'modifier.utilisateur': 'تعديل المستخدم',
        'confirmer.suppression.utilisateur': 'هل أنت متأكد من أنك تريد حذف المستخدم',
        'action.irreversible': 'هذا الإجراء غير قابل للإلغاء.',
        'tableau.de.bord.admin': 'لوحة تحكم الإدارة',
        'vue.ensemble': 'نظرة عامة',
        'gestion.des.utilisateurs': 'إدارة المستخدمين',
        'parametres': 'الإعدادات',
        'statistiques': 'الإحصائيات',
        'utilisateurs.totaux': 'إجمالي المستخدمين',
        'ajouter.un.utilisateur': 'إضافة مستخدم',
        'ajouter.un.nouvel.utilisateur': 'إضافة مستخدم جديد',
        'utilisateurs': 'المستخدمون'
    },
    zh: {
        'erreur.chargement.utilisateurs': '加载用户时出错',
        'utilisateur.cree.succes': '用户 {{email}} 创建成功',
        'erreur.creation.utilisateur': '创建用户时出错',
        'utilisateur.supprime.succes': '用户 {{email}} 删除成功',
        'erreur.suppression.utilisateur': '删除用户时出错',
        'erreur.mise.a.jour.utilisateur': '更新用户时出错',
        'utilisateur.mis.a.jour.succes': '用户更新成功',
        'utilisateurs.trouves': '找到用户',
        'chargement.utilisateurs': '正在加载用户...',
        'aucun.utilisateur.trouve': '未找到用户。',
        'modifier.utilisateur': '编辑用户',
        'confirmer.suppression.utilisateur': '您确定要删除用户',
        'action.irreversible': '此操作不可逆。',
        'tableau.de.bord.admin': '管理员仪表板',
        'vue.ensemble': '概览',
        'gestion.des.utilisateurs': '用户管理',
        'parametres': '设置',
        'statistiques': '统计',
        'utilisateurs.totaux': '用户总数',
        'ajouter.un.utilisateur': '添加用户',
        'ajouter.un.nouvel.utilisateur': '添加新用户',
        'utilisateurs': '用户'
    },
    pt: {
        'erreur.chargement.utilisateurs': 'Erro ao carregar usuários',
        'utilisateur.cree.succes': 'Usuário {{email}} criado com sucesso',
        'erreur.creation.utilisateur': 'Erro ao criar usuário',
        'utilisateur.supprime.succes': 'Usuário {{email}} excluído com sucesso',
        'erreur.suppression.utilisateur': 'Erro ao excluir usuário',
        'erreur.mise.a.jour.utilisateur': 'Erro ao atualizar usuário',
        'utilisateur.mis.a.jour.succes': 'Usuário atualizado com sucesso',
        'utilisateurs.trouves': 'usuário(s) encontrado(s)',
        'chargement.utilisateurs': 'Carregando usuários...',
        'aucun.utilisateur.trouve': 'Nenhum usuário encontrado.',
        'modifier.utilisateur': 'Editar usuário',
        'confirmer.suppression.utilisateur': 'Tem certeza de que deseja excluir o usuário',
        'action.irreversible': 'Esta ação é irreversível.',
        'tableau.de.bord.admin': 'Painel de Administração',
        'vue.ensemble': 'Visão Geral',
        'gestion.des.utilisateurs': 'Gestão de Usuários',
        'parametres': 'Configurações',
        'statistiques': 'Estatísticas',
        'utilisateurs.totaux': 'Total de Usuários',
        'ajouter.un.utilisateur': 'Adicionar Usuário',
        'ajouter.un.nouvel.utilisateur': 'Adicionar Novo Usuário',
        'utilisateurs': 'Usuários'
    },
    nl: {
        'erreur.chargement.utilisateurs': 'Fout bij het laden van gebruikers',
        'utilisateur.cree.succes': 'Gebruiker {{email}} succesvol aangemaakt',
        'erreur.creation.utilisateur': 'Fout bij het aanmaken van gebruiker',
        'utilisateur.supprime.succes': 'Gebruiker {{email}} succesvol verwijderd',
        'erreur.suppression.utilisateur': 'Fout bij het verwijderen van gebruiker',
        'erreur.mise.a.jour.utilisateur': 'Fout bij het bijwerken van gebruiker',
        'utilisateur.mis.a.jour.succes': 'Gebruiker succesvol bijgewerkt',
        'utilisateurs.trouves': 'gebruiker(s) gevonden',
        'chargement.utilisateurs': 'Gebruikers laden...',
        'aucun.utilisateur.trouve': 'Geen gebruikers gevonden.',
        'modifier.utilisateur': 'Gebruiker bewerken',
        'confirmer.suppression.utilisateur': 'Weet u zeker dat u de gebruiker wilt verwijderen',
        'action.irreversible': 'Deze actie is onomkeerbaar.',
        'tableau.de.bord.admin': 'Beheerdersdashboard',
        'vue.ensemble': 'Overzicht',
        'gestion.des.utilisateurs': 'Gebruikersbeheer',
        'parametres': 'Instellingen',
        'statistiques': 'Statistieken',
        'utilisateurs.totaux': 'Totaal Gebruikers',
        'ajouter.un.utilisateur': 'Gebruiker Toevoegen',
        'ajouter.un.nouvel.utilisateur': 'Nieuwe Gebruiker Toevoegen',
        'utilisateurs': 'Gebruikers'
    }
};

const languages = ['fr', 'en', 'es', 'ar', 'zh', 'pt', 'nl'];

console.log('🚀 Ajout des traductions pour le tableau de bord admin...');

languages.forEach(lang => {
    const filePath = `C:/Users/Mon PC/Desktop/ChineTonUsine_Bolt alt3/src/locales/${lang}.json`;

    try {
        // Lire le fichier existant
        const content = JSON.parse(fs.readFileSync(filePath, 'utf8'));

        // Ajouter les nouvelles traductions
        Object.assign(content.translation, adminTranslations[lang]);

        // Écrire le fichier mis à jour
        fs.writeFileSync(filePath, JSON.stringify(content, null, 4), 'utf8');

        console.log(`✅ ${lang}.json mis à jour avec ${Object.keys(adminTranslations[lang]).length} nouvelles traductions`);

    } catch (error) {
        console.error(`❌ Erreur avec ${lang}.json:`, error.message);
    }
});

console.log('🎉 Traductions ajoutées avec succès !');

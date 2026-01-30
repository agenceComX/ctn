const fs = require('fs');
const path = require('path');

// Nouvelles traductions manquantes pour l'admin panel
const newTranslations = {
    fr: {
        // Erreurs et logs
        'erreur.creation': 'Erreur lors de la création:',
        'erreur.suppression': 'Erreur lors de la suppression:',
        'erreur.mise.a.jour': 'Erreur lors de la mise à jour:',
        'erreur.mise.a.jour.utilisateur': 'Erreur lors de la mise à jour de l\'utilisateur',

        // Interface utilisateur
        'mot.de.passe': 'Mot de passe',
        'nom': 'Nom',
        'email': 'Email',
        'role': 'Rôle',

        // Rôles utilisateurs
        'role.client': 'Client',
        'role.fournisseur': 'Fournisseur',
        'role.administrateur': 'Administrateur',

        // Actions
        'modifier.utilisateur': 'Modifier l\'utilisateur',
        'utilisateur.mis.a.jour.succes': 'Utilisateur mis à jour avec succès',

        // Interface admin
        'admin.panel': 'Admin Panel',
        'version': 'v1.0'
    },

    en: {
        // Errors and logs
        'erreur.creation': 'Creation error:',
        'erreur.suppression': 'Deletion error:',
        'erreur.mise.a.jour': 'Update error:',
        'erreur.mise.a.jour.utilisateur': 'Error updating user',

        // User interface
        'mot.de.passe': 'Password',
        'nom': 'Name',
        'email': 'Email',
        'role': 'Role',

        // User roles
        'role.client': 'Customer',
        'role.fournisseur': 'Supplier',
        'role.administrateur': 'Administrator',

        // Actions
        'modifier.utilisateur': 'Edit user',
        'utilisateur.mis.a.jour.succes': 'User updated successfully',

        // Admin interface
        'admin.panel': 'Admin Panel',
        'version': 'v1.0'
    },

    es: {
        // Errores y logs
        'erreur.creation': 'Error de creación:',
        'erreur.suppression': 'Error de eliminación:',
        'erreur.mise.a.jour': 'Error de actualización:',
        'erreur.mise.a.jour.utilisateur': 'Error al actualizar usuario',

        // Interfaz de usuario
        'mot.de.passe': 'Contraseña',
        'nom': 'Nombre',
        'email': 'Email',
        'role': 'Rol',

        // Roles de usuario
        'role.client': 'Cliente',
        'role.fournisseur': 'Proveedor',
        'role.administrateur': 'Administrador',

        // Acciones
        'modifier.utilisateur': 'Editar usuario',
        'utilisateur.mis.a.jour.succes': 'Usuario actualizado exitosamente',

        // Interfaz admin
        'admin.panel': 'Panel Admin',
        'version': 'v1.0'
    },

    ar: {
        // الأخطاء والسجلات
        'erreur.creation': 'خطأ في الإنشاء:',
        'erreur.suppression': 'خطأ في الحذف:',
        'erreur.mise.a.jour': 'خطأ في التحديث:',
        'erreur.mise.a.jour.utilisateur': 'خطأ في تحديث المستخدم',

        // واجهة المستخدم
        'mot.de.passe': 'كلمة المرور',
        'nom': 'الاسم',
        'email': 'البريد الإلكتروني',
        'role': 'الدور',

        // أدوار المستخدم
        'role.client': 'عميل',
        'role.fournisseur': 'مورد',
        'role.administrateur': 'مدير',

        // الإجراءات
        'modifier.utilisateur': 'تعديل المستخدم',
        'utilisateur.mis.a.jour.succes': 'تم تحديث المستخدم بنجاح',

        // واجهة الإدارة
        'admin.panel': 'لوحة الإدارة',
        'version': 'الإصدار 1.0'
    },

    zh: {
        // 错误和日志
        'erreur.creation': '创建错误：',
        'erreur.suppression': '删除错误：',
        'erreur.mise.a.jour': '更新错误：',
        'erreur.mise.a.jour.utilisateur': '更新用户时出错',

        // 用户界面
        'mot.de.passe': '密码',
        'nom': '姓名',
        'email': '邮箱',
        'role': '角色',

        // 用户角色
        'role.client': '客户',
        'role.fournisseur': '供应商',
        'role.administrateur': '管理员',

        // 操作
        'modifier.utilisateur': '编辑用户',
        'utilisateur.mis.a.jour.succes': '用户更新成功',

        // 管理界面
        'admin.panel': '管理面板',
        'version': 'v1.0'
    },

    pt: {
        // Erros e logs
        'erreur.creation': 'Erro de criação:',
        'erreur.suppression': 'Erro de exclusão:',
        'erreur.mise.a.jour': 'Erro de atualização:',
        'erreur.mise.a.jour.utilisateur': 'Erro ao atualizar usuário',

        // Interface do usuário
        'mot.de.passe': 'Senha',
        'nom': 'Nome',
        'email': 'Email',
        'role': 'Função',

        // Funções do usuário
        'role.client': 'Cliente',
        'role.fournisseur': 'Fornecedor',
        'role.administrateur': 'Administrador',

        // Ações
        'modifier.utilisateur': 'Editar usuário',
        'utilisateur.mis.a.jour.succes': 'Usuário atualizado com sucesso',

        // Interface admin
        'admin.panel': 'Painel Admin',
        'version': 'v1.0'
    },

    nl: {
        // Fouten en logs
        'erreur.creation': 'Aanmaakfout:',
        'erreur.suppression': 'Verwijderingsfout:',
        'erreur.mise.a.jour': 'Update fout:',
        'erreur.mise.a.jour.utilisateur': 'Fout bij bijwerken gebruiker',

        // Gebruikersinterface
        'mot.de.passe': 'Wachtwoord',
        'nom': 'Naam',
        'email': 'Email',
        'role': 'Rol',

        // Gebruikersrollen
        'role.client': 'Klant',
        'role.fournisseur': 'Leverancier',
        'role.administrateur': 'Beheerder',

        // Acties
        'modifier.utilisateur': 'Gebruiker bewerken',
        'utilisateur.mis.a.jour.succes': 'Gebruiker succesvol bijgewerkt',

        // Admin interface
        'admin.panel': 'Admin Paneel',
        'version': 'v1.0'
    }
};

console.log('🔄 AJOUT DES TRADUCTIONS MANQUANTES ADMIN...');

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

console.log('✨ Traductions ajoutées avec succès !');
console.log(`📊 Total: ${Object.keys(newTranslations.fr).length} nouvelles clés × 7 langues = ${Object.keys(newTranslations.fr).length * 7} traductions`);

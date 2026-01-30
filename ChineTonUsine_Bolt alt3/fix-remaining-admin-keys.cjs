#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

/**
 * Script pour corriger les dernières clés problématiques de l'admin
 */

const fixRemainingAdminKeys = () => {
    console.log('🔧 Correction des dernières clés problématiques...\n');

    // Clés à corriger avec leurs bonnes traductions
    const finalTranslations = {
        // Messages de debug/log - peuvent être laissés en anglais technique
        '✅ Connexion admin réussie: ${adminEmail}': {
            fr: 'Connexion admin réussie',
            en: 'Admin login successful',
            es: 'Conexión de administrador exitosa',
            ar: 'تم تسجيل دخول المشرف بنجاح',
            zh: '管理员登录成功',
            pt: 'Login de administrador bem-sucedido',
            nl: 'Admin login succesvol'
        },
        '✅ Déconnexion réussie': {
            fr: 'Déconnexion réussie',
            en: 'Logout successful',
            es: 'Cierre de sesión exitoso',
            ar: 'تم تسجيل الخروج بنجاح',
            zh: '登出成功',
            pt: 'Logout bem-sucedido',
            nl: 'Uitloggen succesvol'
        },
        '✅ Utilisateur test créé: ${testUserEmail}\nUID: ${result.user?.uid}': {
            fr: 'Utilisateur test créé avec succès',
            en: 'Test user created successfully',
            es: 'Usuario de prueba creado exitosamente',
            ar: 'تم إنشاء مستخدم الاختبار بنجاح',
            zh: '测试用户创建成功',
            pt: 'Usuário de teste criado com sucesso',
            nl: 'Test gebruiker succesvol aangemaakt'
        },
        '❌ Erreur connexion admin: ${error.message}': {
            fr: 'Erreur de connexion admin',
            en: 'Admin login error',
            es: 'Error de conexión de administrador',
            ar: 'خطأ في تسجيل دخول المشرف',
            zh: '管理员登录错误',
            pt: 'Erro de login de administrador',
            nl: 'Admin login fout'
        },
        '❌ Erreur création: ${result.error}': {
            fr: 'Erreur de création',
            en: 'Creation error',
            es: 'Error de creación',
            ar: 'خطأ في الإنشاء',
            zh: '创建错误',
            pt: 'Erro de criação',
            nl: 'Aanmaak fout'
        },
        '❌ Erreur déconnexion: ${error.message}': {
            fr: 'Erreur de déconnexion',
            en: 'Logout error',
            es: 'Error de cierre de sesión',
            ar: 'خطأ في تسجيل الخروج',
            zh: '登出错误',
            pt: 'Erro de logout',
            nl: 'Uitlog fout'
        },
        '❌ Erreur: ${result.error}': {
            fr: 'Erreur système',
            en: 'System error',
            es: 'Error del sistema',
            ar: 'خطأ في النظام',
            zh: '系统错误',
            pt: 'Erro do sistema',
            nl: 'Systeem fout'
        },
        '❌ Veuillez entrer le mot de passe admin': {
            fr: 'Veuillez entrer le mot de passe admin',
            en: 'Please enter the admin password',
            es: 'Por favor ingrese la contraseña de administrador',
            ar: 'يرجى إدخال كلمة مرور المشرف',
            zh: '请输入管理员密码',
            pt: 'Por favor, insira a senha do administrador',
            nl: 'Voer het admin wachtwoord in'
        },
        '💥 Erreur Firebase: ${error.message}': {
            fr: 'Erreur Firebase',
            en: 'Firebase error',
            es: 'Error de Firebase',
            ar: 'خطأ فايربيز',
            zh: 'Firebase错误',
            pt: 'Erro do Firebase',
            nl: 'Firebase fout'
        },
        '💥 Exception: ${error.message}': {
            fr: 'Exception système',
            en: 'System exception',
            es: 'Excepción del sistema',
            ar: 'استثناء النظام',
            zh: '系统异常',
            pt: 'Exceção do sistema',
            nl: 'Systeem uitzondering'
        },
        // Clés dynamiques - versions simplifiées
        'containers.status.${container.status}': {
            fr: 'Statut du conteneur',
            en: 'Container status',
            es: 'Estado del contenedor',
            ar: 'حالة الحاوية',
            zh: '容器状态',
            pt: 'Status do contêiner',
            nl: 'Container status'
        },
        'role.${user.role}': {
            fr: 'Rôle utilisateur',
            en: 'User role',
            es: 'Rol del usuario',
            ar: 'دور المستخدم',
            zh: '用户角色',
            pt: 'Função do usuário',
            nl: 'Gebruikersrol'
        }
    };

    // Nettoyer les clés vraiment problématiques
    const keysToIgnore = [
        '33.1.23.45.67.89', // IP address
        'a', // Lettre isolée
        '19216810241010000810172160012' // Chaîne corrompue
    ];

    const languages = ['fr', 'en', 'es', 'ar', 'zh', 'pt', 'nl'];

    languages.forEach(lang => {
        const langPath = path.join(__dirname, 'src', 'locales', `${lang}.json`);

        try {
            const content = fs.readFileSync(langPath, 'utf8');
            const data = JSON.parse(content);

            let added = 0;

            // Ajouter les traductions finales
            Object.entries(finalTranslations).forEach(([key, translations]) => {
                if (!data.translation[key] && translations[lang]) {
                    data.translation[key] = translations[lang];
                    added++;
                }
            });

            // Supprimer les clés problématiques s'elles existent
            keysToIgnore.forEach(key => {
                if (data.translation[key]) {
                    delete data.translation[key];
                    console.log(`🗑️ ${lang}.json: Clé "${key}" supprimée`);
                }
            });

            if (added > 0) {
                fs.writeFileSync(langPath, JSON.stringify(data, null, 4));
                console.log(`✅ ${lang}.json: ${added} traductions finales ajoutées`);
            } else {
                console.log(`⚪ ${lang}.json: Aucune traduction finale à ajouter`);
            }
        } catch (error) {
            console.error(`❌ Erreur pour ${lang}.json:`, error.message);
        }
    });

    console.log(`\n🎉 Corrections finales terminées !`);
    console.log(`\n📋 Clés ignorées (trop corrompues): ${keysToIgnore.join(', ')}`);
};

fixRemainingAdminKeys();

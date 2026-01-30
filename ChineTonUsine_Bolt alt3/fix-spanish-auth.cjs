const fs = require('fs');
const path = require('path');

// Chemin vers les fichiers de traduction
const localesDir = path.join(__dirname, 'src', 'locales');

// Traductions espagnoles manquantes
const spanishAuthTranslations = {
    "loginDescription": "Inicia sesión para acceder a tu cuenta",
    "accountType": "Tipo de cuenta",
    "emailPlaceholder": "tu@email.com",
    "passwordPlaceholder": "••••••••",
    "rememberMe": "Recordarme",
    "forgotPassword": "¿Olvidaste tu contraseña?",
    "loginButton": "Iniciar Sesión",
    "loggingIn": "Iniciando sesión...",
    "createAccount": "Crear Cuenta",
    "registerDescription": "Crea tu cuenta para comenzar",
    "fullName": "Nombre completo",
    "yourNamePlaceholder": "Tu nombre completo",
    "nameRequired": "El nombre es obligatorio",
    "emailRequired": "El email es obligatorio",
    "passwordMinLength": "La contraseña debe contener al menos 6 caracteres",
    "passwordsDoNotMatch": "Las contraseñas no coinciden",
    "registrationError": "Error de registro",
    "creatingAccount": "Creando cuenta...",
    "createMyAccount": "Crear mi cuenta",
    "hasAccountQuestion": "¿Ya tienes una cuenta?",
    "role.customerTitle": "Cliente",
    "role.supplierTitle": "Proveedor",
    "role.sourcerTitle": "Comprador",
    "role.customerDescription": "Comprar productos de proveedores",
    "role.supplierDescription": "Vender tus productos a clientes",
    "role.sourcerDescription": "Ayudar a clientes a encontrar los mejores proveedores"
};

function addSpanishAuthTranslations() {
    const filePath = path.join(localesDir, 'es.json');

    if (!fs.existsSync(filePath)) {
        console.log('❌ Fichier es.json non trouvé');
        return;
    }

    const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
    let addedCount = 0;

    Object.entries(spanishAuthTranslations).forEach(([key, value]) => {
        if (!data.translation[key]) {
            data.translation[key] = value;
            addedCount++;
            console.log(`✅ Ajouté ES: ${key} = "${value}"`);
        }
    });

    if (addedCount > 0) {
        fs.writeFileSync(filePath, JSON.stringify(data, null, 4), 'utf8');
        console.log(`📝 Fichier es.json mis à jour (${addedCount} nouvelles traductions)`);
    } else {
        console.log('ℹ️  Aucune traduction à ajouter pour l\'espagnol');
    }
}

console.log('🇪🇸 Ajout des traductions d\'authentification manquantes pour l\'espagnol...\n');
addSpanishAuthTranslations();
console.log('\n✨ Terminé!');

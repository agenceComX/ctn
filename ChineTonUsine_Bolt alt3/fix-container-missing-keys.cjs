const fs = require('fs');
const path = require('path');

// Clés manquantes identifiées dans la capture des conteneurs
const missingContainerKeys = {
    // Statuts des conteneurs
    'containers.status': {
        fr: 'Statut',
        en: 'Status',
        es: 'Estado',
        zh: '状态',
        ar: 'الحالة',
        pt: 'Status',
        nl: 'Status'
    },
    'Containers.Status.Active': {
        fr: 'Actif',
        en: 'Active',
        es: 'Activo',
        zh: '活跃',
        ar: 'نشط',
        pt: 'Ativo',
        nl: 'Actief'
    },
    'Containers.Status.Closed': {
        fr: 'Fermé',
        en: 'Closed',
        es: 'Cerrado',
        zh: '已关闭',
        ar: 'مغلق',
        pt: 'Fechado',
        nl: 'Gesloten'
    },

    // Capacité des conteneurs
    'containers.capacity': {
        fr: 'Capacité',
        en: 'Capacity',
        es: 'Capacidad',
        zh: '容量',
        ar: 'السعة',
        pt: 'Capacidade',
        nl: 'Capaciteit'
    },

    // Messages des conteneurs
    'containers.availableMessage': {
        fr: 'Espace disponible pour réservation',
        en: 'Space available for booking',
        es: 'Espacio disponible para reserva',
        zh: '可预订空间',
        ar: 'مساحة متاحة للحجز',
        pt: 'Espaço disponível para reserva',
        nl: 'Ruimte beschikbaar voor boeking'
    },
    'containers.closedMessage': {
        fr: 'Ce conteneur est fermé',
        en: 'This container is closed',
        es: 'Este contenedor está cerrado',
        zh: '此集装箱已关闭',
        ar: 'هذه الحاوية مغلقة',
        pt: 'Este contêiner está fechado',
        nl: 'Deze container is gesloten'
    },

    // Informations de transport
    'containers.departure': {
        fr: 'Départ',
        en: 'Departure',
        es: 'Salida',
        zh: '出发',
        ar: 'المغادرة',
        pt: 'Partida',
        nl: 'Vertrek'
    },
    'containers.arrival': {
        fr: 'Arrivée',
        en: 'Arrival',
        es: 'Llegada',
        zh: '到达',
        ar: 'الوصول',
        pt: 'Chegada',
        nl: 'Aankomst'
    },
    'containers.estimatedDeparture': {
        fr: 'Départ estimé',
        en: 'Estimated Departure',
        es: 'Salida Estimada',
        zh: '预计出发',
        ar: 'المغادرة المقدرة',
        pt: 'Partida Estimada',
        nl: 'Geschatte Vertrek'
    },

    // Boutons d'action
    'preorder.button': {
        fr: 'Précommander',
        en: 'Preorder',
        es: 'Reservar',
        zh: '预订',
        ar: 'طلب مسبق',
        pt: 'Pré-encomendar',
        nl: 'Voorbestellen'
    },

    // Messages d'action pour les conteneurs
    'containers.reserveSpace': {
        fr: 'Réserver de l\'espace',
        en: 'Reserve Space',
        es: 'Reservar Espacio',
        zh: '预订空间',
        ar: 'حجز مساحة',
        pt: 'Reservar Espaço',
        nl: 'Ruimte Reserveren'
    },

    // Status détaillés
    'containers.loading': {
        fr: 'Chargement...',
        en: 'Loading...',
        es: 'Cargando...',
        zh: '加载中...',
        ar: 'جاري التحميل...',
        pt: 'Carregando...',
        nl: 'Laden...'
    },
    'containers.error': {
        fr: 'Erreur de chargement',
        en: 'Loading Error',
        es: 'Error de Carga',
        zh: '加载错误',
        ar: 'خطأ في التحميل',
        pt: 'Erro de Carregamento',
        nl: 'Laadfouten'
    },

    // Messages de disponibilité
    'containers.almostFullMessage': {
        fr: 'Presque complet - réservez rapidement',
        en: 'Almost full - book quickly',
        es: 'Casi lleno - reserve rápidamente',
        zh: '几乎满载 - 请尽快预订',
        ar: 'ممتلئ تقريباً - احجز بسرعة',
        pt: 'Quase cheio - reserve rapidamente',
        nl: 'Bijna vol - boek snel'
    }
};

// Fonction pour ajouter les clés manquantes à un fichier de langue
const addMissingKeysToLanguage = (lang) => {
    const filePath = path.join(__dirname, 'src', 'locales', `${lang}.json`);

    try {
        const content = fs.readFileSync(filePath, 'utf8');
        const translations = JSON.parse(content);

        let updated = false;

        // Ajouter les clés manquantes
        Object.entries(missingContainerKeys).forEach(([key, values]) => {
            if (!translations.translation[key] && values[lang]) {
                translations.translation[key] = values[lang];
                updated = true;
                console.log(`✅ Ajouté "${key}": "${values[lang]}" en ${lang.toUpperCase()}`);
            }
        });

        if (updated) {
            // Réécrire le fichier avec les nouvelles clés
            fs.writeFileSync(filePath, JSON.stringify(translations, null, 2), 'utf8');
            console.log(`📝 Fichier ${lang}.json mis à jour`);
        } else {
            console.log(`ℹ️  Aucune mise à jour nécessaire pour ${lang}.json`);
        }

    } catch (error) {
        console.error(`❌ Erreur lors de la mise à jour de ${lang}.json:`, error.message);
    }
};

console.log('🔧 Ajout des clés manquantes pour les conteneurs...\n');

// Mettre à jour tous les fichiers de langue
const languages = ['fr', 'en', 'es', 'zh', 'ar', 'pt', 'nl'];
languages.forEach(lang => {
    console.log(`\n📁 Traitement de ${lang}.json:`);
    addMissingKeysToLanguage(lang);
});

console.log('\n✨ Mise à jour des traductions pour les conteneurs terminée!');

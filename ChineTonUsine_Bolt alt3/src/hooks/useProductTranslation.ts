import { useLanguage } from '../context/LanguageContext';

// Mapping des noms de produits vers les clés de traduction
const productNameMappings: Record<string, string> = {
    // Produits visibles dans l'interface (capture d'écran)
    'Premium UV400 Sunglasses': 'lunettes.soleil.premium.uv400',
    'Lunettes de Soleil Premium UV400': 'lunettes.soleil.premium.uv400',
    'Montre Connecte Smartwatch Pro X1': 'montre.connectee.smartwatch.pro.x1',
    'Powerbank 20000mAh Ultra-Compact': 'powerbank.20000mah.ultra.compact',
    'Chargeur Sans Fil Rapide 15W': 'chargeur.sans.fil.rapide.15w',
    'Écouteurs Bluetooth Pro 5.0': 'ecouteurs.bluetooth.pro.5.0',
    'Housse Téléphone Protection 360°': 'housse.telephone.protection.360',

    // Produits existants
    'Smartphone Android': 'smartphone.android',
    'Ordinateur portable': 'ordinateur.portable',
    'Montre connectée': 'montre.connectee',
    'Chaussures sport': 'chaussures.sport',
    'Sac à dos': 'sac.dos',
    'Caméra d\'action': 'camera.action',
    'Tablette tactile': 'tablette.tactile',
    'Enceinte Bluetooth': 'enceinte.bluetooth',
    'Casque gaming': 'casque.gaming',
    'Batterie externe portable': 'powerbank.portable',
    'Câble USB-C': 'cable.usb.c',
    'Chargeur sans fil': 'chargeur.sans.fil',
    'Support téléphone': 'support.telephone',
    'Coque protection': 'coque.protection',
    'Verre trempé': 'verre.trempe',
    'Souris sans fil': 'souris.sans.fil',
    'Clavier mécanique': 'clavier.mecanique',
    'Câble Micro USB': 'micro.usb',
    'Adaptateur secteur': 'adaptateur.secteur',
    'Disque dur externe': 'disque.dur.externe',
    'Écouteurs Bluetooth': 'ecouteurs.bluetooth',
    'Perceuse électrique 18V': 'perceuse.electrique',
    'Crème hydratante anti-âge': 'creme.hydratante',
    'Sérum vitamine C': 'serum.vitamine',


    // Produits anglais manquants
    'Wireless Bluetooth Headphones': 'casque.bluetooth.sans.fil',
    'Smart Fitness Watch': 'montre.fitness.intelligente',
    '4K Action Camera': 'camera.action.4k',
    'Portable Power Bank': 'batterie.externe.portable',
    'Gaming Mechanical Keyboard': 'clavier.mecanique.gaming',
    'USB-C Fast Charger': 'chargeur.rapide.usb.c',
    'Noise Cancelling Headphones': 'casque.reduction.bruit',
    'Waterproof Phone Case': 'coque.etanche.telephone',
    'LED Desk Lamp': 'lampe.bureau.led',
    'Bluetooth Speaker': 'enceinte.bluetooth',
    'Wireless Mouse': 'souris.sans.fil',
    'Phone Stand Holder': 'support.telephone',
    'Car Phone Mount': 'support.voiture.telephone',
    // Nouveaux produits
    'Drone avec caméra 4K': 'drone.camera.4k',
    'Mini projecteur portable': 'projecteur.mini.portable',
    'Station de charge sans fil': 'station.charge.sans.fil',
    'Montre sport fitness': 'montre.sport.fitness',
    'Sac de voyage cabine': 'sac.voyage.cabine',
    'Lunettes de soleil polarisées': 'lunettes.soleil.polarisees',
    'Purificateur d\'air HEPA': 'purificateur.air.hepa',
    'Aspirateur robot intelligent': 'aspirateur.robot.intelligent',
    'Lampe LED bureau USB': 'lampe.led.bureau.usb',
    'Perceuse-visseuse sans fil': 'perceuse.visseuse.sans.fil'
};

/**
 * Hook pour traduire les noms de produits
 */
export const useProductTranslation = () => {
    const { t } = useLanguage();

    /**
     * Traduit le nom d'un produit
     * @param productName - Nom original du produit
     * @returns Nom traduit ou nom original si pas de traduction
     */
    const translateProductName = (productName: string): string => {
        const translationKey = productNameMappings[productName];

        if (translationKey) {
            const translated = t(translationKey);
            // Si la traduction existe et n'est pas identique à la clé, on l'utilise
            if (translated !== translationKey) {
                return translated;
            }
        }

        // Fallback: retourner le nom original
        return productName;
    };

    /**
     * Traduit le nom d'un produit avec détection automatique
     * @param productName - Nom du produit (peut contenir des variations)
     * @returns Nom traduit
     */
    const translateProductNameSmart = (productName: string): string => {
        // Nettoyage du nom pour la correspondance
        const cleanName = productName.trim();

        // Recherche exacte
        let translationKey = productNameMappings[cleanName];

        if (!translationKey) {
            // Recherche par mots-clés si pas de correspondance exacte
            const keywords = Object.keys(productNameMappings);
            const matchedKey = keywords.find(key =>
                key.toLowerCase().includes(cleanName.toLowerCase()) ||
                cleanName.toLowerCase().includes(key.toLowerCase())
            );

            if (matchedKey) {
                translationKey = productNameMappings[matchedKey];
            }
        }

        if (translationKey) {
            const translated = t(translationKey);
            // Si la traduction existe et n'est pas identique à la clé, on l'utilise
            // Même si elle est identique au nom original, on l'accepte (cas du français)
            if (translated && translated !== translationKey) {
                return translated;
            }
        }

        // Fallback: retourner le nom original
        return productName;
    };

    return {
        translateProductName,
        translateProductNameSmart,
        productNameMappings
    };
};

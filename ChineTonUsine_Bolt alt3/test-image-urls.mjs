// Script de test des URLs d'images Unsplash
async function testImageUrls() {
    const testUrls = [
        'https://images.unsplash.com/photo-1585979542925-f4c7c52b1c1c?w=800&h=800&fit=crop',
        'https://images.unsplash.com/photo-1609592806003-c8b24c4e16db?w=800&h=800&fit=crop',
        'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&h=800&fit=crop',
        'https://images.unsplash.com/photo-1556656793-08538906a9f8?w=800&h=800&fit=crop'
    ];

    console.log('🧪 Test de connectivité des images Unsplash...\n');

    for (const url of testUrls) {
        try {
            const response = await fetch(url, { method: 'HEAD' });
            if (response.ok) {
                console.log(`✅ ${url} - Accessible`);
            } else {
                console.log(`❌ ${url} - Erreur ${response.status}`);
            }
        } catch (error) {
            console.log(`❌ ${url} - Erreur réseau:`, error.message);
        }
    }
}

// Exécuter le test si dans un environnement Node.js
if (typeof module !== 'undefined' && module.exports) {
    testImageUrls();
}

// Exporter pour utilisation dans le navigateur
if (typeof window !== 'undefined') {
    window.testImageUrls = testImageUrls;
}

export { testImageUrls };

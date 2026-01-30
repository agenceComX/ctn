import { Product } from '../types';
import { products as initialProducts } from '../data/products';

const STORAGE_KEY = 'global_products_list';

type ProductListener = () => void;

/**
 * Service centralisé de gestion des produits (Singleton)
 * Gère la synchronisation entre localStorage et les données des fournisseurs
 */
class ProductsService {
  private static instance: ProductsService | null = null;
  private listeners: Set<ProductListener> = new Set();

  private constructor() {
    // Constructeur privé pour le pattern Singleton
  }

  static getInstance(): ProductsService {
    if (!ProductsService.instance) {
      ProductsService.instance = new ProductsService();
    }
    return ProductsService.instance;
  }

  /**
   * S'abonner aux changements de la liste des produits
   * @returns Fonction de désabonnement
   */
  subscribe(listener: ProductListener): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  /**
   * Notifier tous les listeners d'un changement
   */
  private notifyListeners(): void {
    this.listeners.forEach(listener => {
      try {
        listener();
      } catch (error) {
        console.error('Erreur lors de la notification d\'un listener:', error);
      }
    });
  }

  /**
   * Récupérer les produits depuis le localStorage de manière sécurisée
   */
  private getFromStorage(): Product[] | null {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (!saved) return null;
      
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
      return null;
    } catch (error) {
      console.error('Erreur lors de la lecture du localStorage:', error);
      return null;
    }
  }

  /**
   * Obtenir tous les produits (cache localStorage + produits par défaut)
   */
  getAllProducts(): Product[] {
    const cachedProducts = this.getFromStorage();
    
    if (cachedProducts) {
      console.log('🔍 ProductsService: Produits chargés depuis localStorage:', cachedProducts.length);
      return cachedProducts;
    }

    // Validation des produits initiaux
    if (!initialProducts || !Array.isArray(initialProducts) || initialProducts.length === 0) {
      console.error('❌ ProductsService: Aucun produit initial trouvé');
      return [];
    }

    console.log('📦 ProductsService: Initialisation avec produits par défaut:', initialProducts.length);
    this.saveProducts(initialProducts);
    return initialProducts;
  }
  /**
   * Sauvegarder la liste complète des produits
   */
  saveProducts(products: Product[]): void {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
      this.notifyListeners();
    } catch (error) {
      console.error('Erreur lors de la sauvegarde des produits:', error);
    }
  }

  /**
   * Ajouter un nouveau produit (en tête de liste)
   */
  addProduct(product: Product): void {
    const currentProducts = this.getAllProducts();
    this.saveProducts([product, ...currentProducts]);
  }

  /**
   * Mettre à jour un produit existant par son ID
   */
  updateProduct(productId: string, updates: Partial<Product>): void {
    const currentProducts = this.getAllProducts();
    const updatedProducts = currentProducts.map(p =>
      p.id === productId ? { ...p, ...updates } : p
    );
    this.saveProducts(updatedProducts);
  }

  /**
   * Forcer la réinitialisation avec les produits par défaut
   */
  forceReset(): void {
    localStorage.removeItem(STORAGE_KEY);
    console.log('🔄 ProductsService: Réinitialisation forcée');
    this.saveProducts(initialProducts);
  }

  /**
   * Supprimer un produit par son ID
   */
  deleteProduct(productId: string): void {
    const currentProducts = this.getAllProducts();
    this.saveProducts(currentProducts.filter(p => p.id !== productId));
  }

  /**
   * Obtenir les produits d'un fournisseur spécifique
   */
  getSupplierProducts(supplierId?: string): Product[] {
    const allProducts = this.getAllProducts();
    
    if (!supplierId) {
      return allProducts;
    }

    return allProducts.filter(product =>
      (product as Product & { supplierId?: string }).supplierId === supplierId
    );
  }

  /**
   * Obtenir un produit par son ID
   */
  getProductById(id: string): Product | undefined {
    return this.getAllProducts().find(product => product.id === id);
  }

  /**
   * Réinitialiser aux produits par défaut
   */
  resetToDefault(): void {
    this.saveProducts(initialProducts);
  }

  /**
   * Synchroniser les produits d'un fournisseur avec la base globale
   */
  syncSupplierProducts(supplierProducts: Product[]): void {
    const allProducts = this.getAllProducts();
    const supplierProductIds = new Set(supplierProducts.map(p => p.id));
    
    // Conserver les produits qui ne viennent pas du fournisseur
    const otherProducts = allProducts.filter(p => !supplierProductIds.has(p.id));
    
    this.saveProducts([...supplierProducts, ...otherProducts]);
  }
}

export const productsService = ProductsService.getInstance();

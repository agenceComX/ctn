import { useState, useEffect, useCallback, useMemo } from 'react';
import { productsService } from '../services/productsService';
import { Product as MockProduct } from '../types';

// Interface pour les éléments de liste de produits
export interface ProductListItem {
  id: string;
  name: string;
  price: number;
  moq: number;
  category: string;
  image: string;
  supplier: {
    id: string;
    name: string;
    email: string;
    location: string;
    rating: number;
    verified: boolean;
  };
  description: string;
  variants: string[];
  stock: number;
  tags: string[];
  discount?: {
    minQty: number;
    percentage: number;
  };
}

// Valeurs par défaut pour le fournisseur
const DEFAULT_SUPPLIER_VALUES = {
  email: 'contact@supplier.com',
  rating: 4.5,
  verified: true
} as const;

// Valeurs par défaut pour le produit
const DEFAULT_PRODUCT_VALUES = {
  variants: [] as string[],
  stock: 1000,
  tags: [] as string[],
  discountMinQty: 100
} as const;

/**
 * Convertit un Product mock en ProductListItem
 * Gère les types multilingues et les valeurs par défaut
 */
const convertMockProductToListItem = (product: MockProduct): ProductListItem => ({
  id: product.id,
  name: typeof product.name === 'object' ? product.name.fr : product.name,
  price: typeof product.price === 'object' ? product.price.cny : product.price,
  moq: product.moq,
  category: product.category,
  image: product.images[0] || '',
  supplier: {
    id: product.supplier.id,
    name: product.supplier.name,
    email: product.supplier.email || DEFAULT_SUPPLIER_VALUES.email,
    location: product.supplier.location,
    rating: DEFAULT_SUPPLIER_VALUES.rating,
    verified: DEFAULT_SUPPLIER_VALUES.verified
  },
  description: typeof product.description === 'object' ? product.description.fr : product.description,
  variants: DEFAULT_PRODUCT_VALUES.variants,
  stock: DEFAULT_PRODUCT_VALUES.stock,
  tags: DEFAULT_PRODUCT_VALUES.tags,
  discount: product.discount ? {
    minQty: DEFAULT_PRODUCT_VALUES.discountMinQty,
    percentage: product.discount
  } : undefined
});

// Hook pour récupérer tous les produits
export const useProducts = () => {
  const [products, setProducts] = useState<ProductListItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fonction de chargement mémorisée pour éviter les re-créations
  const loadProducts = useCallback(() => {
    try {
      const mockProducts = productsService.getAllProducts();
      return mockProducts.map(convertMockProductToListItem);
    } catch (err) {
      throw err instanceof Error ? err : new Error('Erreur inconnue');
    }
  }, []);

  // Fonction de refetch exposée
  const refetch = useCallback(() => {
    try {
      setLoading(true);
      setError(null);
      setProducts(loadProducts());
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Erreur inconnue';
      setError(errorMessage);
      console.error('Erreur lors du rechargement des produits:', err);
    } finally {
      setLoading(false);
    }
  }, [loadProducts]);

  useEffect(() => {
    // Chargement initial
    try {
      setLoading(true);
      setError(null);
      setProducts(loadProducts());
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Erreur inconnue';
      setError(errorMessage);
      console.error('Erreur lors du chargement des produits:', err);
    } finally {
      setLoading(false);
    }

    // Abonnement aux changements du service
    const unsubscribe = productsService.subscribe(() => {
      try {
        setProducts(loadProducts());
      } catch (err) {
        console.error('Erreur lors de la mise à jour des produits:', err);
      }
    });

    return unsubscribe;
  }, [loadProducts]);

  return { products, loading, error, refetch };
};

// Hook pour récupérer un produit par ID
export const useProduct = (productId: string | undefined) => {
  const [product, setProduct] = useState<MockProduct | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!productId) {
      setProduct(null);
      setLoading(false);
      return;
    }

    const fetchProduct = () => {
      try {
        setLoading(true);
        setError(null);
        const foundProduct = productsService.getProductById(productId);
        setProduct(foundProduct || null);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Erreur inconnue');
        console.error('Erreur lors du chargement du produit:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [productId]);

  return { product, loading, error };
};

// Hook pour filtrer les produits avec mémoïsation
export const useProductFilters = (products: ProductListItem[]) => {
  const [filters, setFilters] = useState({
    category: 'Toutes',
    priceRange: { min: 0, max: 1000 },
    moqRange: { min: 0, max: 1000 },
    searchTerm: ''
  });

  // Mémoïsation du filtrage pour éviter les recalculs inutiles
  const filteredProducts = useMemo(() => {
    const searchTermLower = filters.searchTerm.toLowerCase();
    
    return products.filter(product => {
      // Vérification de la catégorie
      if (filters.category !== 'Toutes' && product.category !== filters.category) {
        return false;
      }
      
      // Vérification du prix
      if (product.price < filters.priceRange.min || product.price > filters.priceRange.max) {
        return false;
      }
      
      // Vérification du MOQ
      if (product.moq < filters.moqRange.min || product.moq > filters.moqRange.max) {
        return false;
      }
      
      // Vérification de la recherche
      if (searchTermLower && 
          !product.name.toLowerCase().includes(searchTermLower) &&
          !product.description.toLowerCase().includes(searchTermLower)) {
        return false;
      }

      return true;
    });
  }, [products, filters]);

  const updateFilters = useCallback((newFilters: Partial<typeof filters>) => {
    setFilters(prev => ({ ...prev, ...newFilters }));
  }, []);

  const clearFilters = useCallback(() => {
    setFilters({
      category: 'Toutes',
      priceRange: { min: 0, max: 1000 },
      moqRange: { min: 0, max: 1000 },
      searchTerm: ''
    });
  }, []);

  return { filteredProducts, filters, updateFilters, clearFilters };
};

// Hook pour obtenir des produits similaires avec mémoïsation
export const useSimilarProducts = (excludeId?: string, category?: string) => {
  const [products, setProducts] = useState<ProductListItem[]>([]);
  const [loading, setLoading] = useState(false);

  const loadSimilarProducts = useCallback(() => {
    if (!category) return [];

    const allProducts = productsService.getAllProducts();
    return allProducts
      .map(convertMockProductToListItem)
      .filter(product => product.category === category && product.id !== excludeId)
      .slice(0, 6); // Limiter à 6 produits similaires
  }, [excludeId, category]);

  useEffect(() => {
    if (!category) {
      setProducts([]);
      return;
    }

    setLoading(true);
    try {
      setProducts(loadSimilarProducts());
    } catch (error) {
      console.error('Erreur lors du chargement des produits similaires:', error);
      setProducts([]);
    } finally {
      setLoading(false);
    }
  }, [category, loadSimilarProducts]);

  return { products, loading };
};

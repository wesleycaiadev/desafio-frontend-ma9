import { create } from 'zustand';
import type { Product, ProductFormData } from '../types/Product';
import { getProducts, createProduct, updateProduct, deleteProduct } from '../services/api';

interface ProductStore {
  products: Product[];
  loading: boolean;
  error: string | null;
  fetchProducts: () => Promise<void>;
  addProduct: (product: ProductFormData) => Promise<void>;
  editProduct: (id: string, product: ProductFormData) => Promise<void>;
  removeProduct: (id: string) => Promise<void>;
}

export const useProductStore = create<ProductStore>((set) => ({
  products: [],
  loading: false,
  error: null,
  
  fetchProducts: async () => {
    set({ loading: true, error: null });
    try {
      const data = await getProducts();
      set({ products: data, loading: false });
    } catch (err) {
      set({ error: 'Erro ao buscar os produtos da API.', loading: false });
    }
  },

  addProduct: async (productData) => {
    try {
      const newProduct = await createProduct(productData);
      set((state) => ({ products: [...state.products, newProduct] }));
    } catch (err) {
      console.error('Erro ao cadastrar produto:', err);
      throw err;
    }
  },

  editProduct: async (id, productData) => {
    try {
      const updated = await updateProduct(id, productData);
      set((state) => ({
        products: state.products.map((p) => (p.id === id ? updated : p)),
      }));
    } catch (err) {
      console.error('Erro ao atualizar produto:', err);
      throw err;
    }
  },

  removeProduct: async (id) => {
    try {
      await deleteProduct(id);
      set((state) => ({
        products: state.products.filter((p) => p.id !== id),
      }));
    } catch (err) {
      console.error('Erro ao deletar produto:', err);
      throw err;
    }
  },
}));
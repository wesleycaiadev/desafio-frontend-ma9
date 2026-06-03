import { describe, it, expect, beforeEach, vi } from 'vitest';
import { useProductStore } from './useProductStore';

describe('useProductStore', () => {
  beforeEach(() => {
    useProductStore.setState({ products: [], loading: false, error: null });
    vi.unstubAllGlobals();
  });

  it('deve adicionar um novo produto à store com sucesso', async () => {
    const mockResponse = {
      ok: true,
      json: () => Promise.resolve({ 
        id: '99', 
        name: 'Produto Teste', 
        category: 'Tech', 
        price: 100, 
        status: 'Ativo',
        createdAt: new Date().toISOString() 
      })
    };
    
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(mockResponse));

    const store = useProductStore.getState();
    await store.addProduct({
      name: 'Produto Teste',
      description: 'Desc',
      category: 'Tech',
      price: 100,
      stock: 10,
      status: 'Ativo'
    });

    const updatedStore = useProductStore.getState();
    expect(updatedStore.products.length).toBe(1);
    expect(updatedStore.products[0].name).toBe('Produto Teste');
  });

  it('deve lidar com erro ao buscar produtos', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false }));

    const store = useProductStore.getState();
    await store.fetchProducts();

    const updatedStore = useProductStore.getState();
    expect(updatedStore.error).toBe('Erro ao buscar os produtos da API.');
    expect(updatedStore.loading).toBe(false);
  });
});

import type { Product, ProductFormData } from "../types/Product";

const BASE_URL = import.meta.env.VITE_API_URL 
  ? `${import.meta.env.VITE_API_URL}/products` 
  : "http://localhost:3001/products";

const fetcher = async (url: string, options?: RequestInit) => {
  const response = await fetch(url, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options?.headers,
    },
  });

  if (!response.ok) {
    throw new Error(`Erro na requisição: ${response.statusText}`);
  }
  // Só tenta fazer parse de JSON se não for DELETE (que pode retornar 204 No Content)
  return response.status !== 204 ? response.json() : null;
};

export const getProducts = (): Promise<Product[]> => {
  return fetcher(BASE_URL);
};

export const createProduct = (product: ProductFormData): Promise<Product> => {
  return fetcher(BASE_URL, {
    method: "POST",
    body: JSON.stringify({
      ...product,
      createdAt: new Date().toISOString(),
    }),
  });
};

export const updateProduct = (id: string, product: Partial<ProductFormData>): Promise<Product> => {
  return fetcher(`${BASE_URL}/${id}`, {
    method: "PATCH",
    body: JSON.stringify(product),
  });
};

export const deleteProduct = (id: string): Promise<void> => {
  return fetcher(`${BASE_URL}/${id}`, { method: "DELETE" });
};
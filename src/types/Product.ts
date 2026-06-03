export interface Product {
  id: string;
  name: string;
  description?: string;
  category: string;
  price: number;
  stock?: number;
  status: "Ativo" | "Inativo";
  createdAt: string;
  imageUrl?: string;
}

export interface ProductFormData {
  name: string;
  description?: string;
  category: string;
  price: number;
  stock?: number;
  status: "Ativo" | "Inativo";
  imageUrl?: string;
}

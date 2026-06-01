export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  status: "Ativo" | "Inativo";
  createdAt: string;
}

export interface ProductFormData {
  name: string;
  category: string;
  price: number;
  status: "Ativo" | "Inativo";
}

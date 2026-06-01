import { useEffect, useState } from "react";
import type { Product } from "../../types/Product";
import { getProducts } from "../../services/api";
import "./ProductList.scss";

export const ProductList = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await getProducts();
        setProducts(data);
      } catch (err) {
        setError("Erro ao carregar os produtos.");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  if (loading) return <p className="loading-text">Carregando produtos...</p>;
  if (error) return <p className="error-text">{error}</p>;

  return (
    <div className="product-list-container">
      <h2>Lista de Produtos</h2>
      
      <div className="product-grid">
        {products.map((product) => (
          <div key={product.id} className="product-card">
            <h3>{product.name}</h3>
            <p className="category">Categoria: {product.category}</p>
            <p className="price">
              {new Intl.NumberFormat("pt-BR", {
                style: "currency",
                currency: "BRL",
              }).format(product.price)}
            </p>
            <span className={`status ${product.status === "Ativo" ? "active" : "inactive"}`}>
              {product.status}
            </span>
            
            <div className="card-actions">
              <button className="edit-btn">Editar</button>
              <button className="delete-btn">Excluir</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
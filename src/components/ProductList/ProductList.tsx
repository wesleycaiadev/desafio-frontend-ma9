import { useEffect, useState, useMemo } from "react";
import { useProductStore } from "../../store/useProductStore";
import { ProductForm } from "../ProductForm/ProductForm";
import type { Product } from "../../types/Product";
import "./ProductList.scss";

export const ProductList = () => {
  const { products, loading, error, fetchProducts, removeProduct } = useProductStore();

  const [filterCategory, setFilterCategory] = useState("");
  const [filterMaxPrice, setFilterMaxPrice] = useState<number | "">("");
  const [filterStatus, setFilterStatus] = useState("");

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [productToEdit, setProductToEdit] = useState<Product | null>(null);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const uniqueCategories = useMemo(() => {
    return Array.from(new Set(products.map((p) => p.category)));
  }, [products]);

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchCategory = filterCategory ? product.category === filterCategory : true;
      const matchPrice = filterMaxPrice ? product.price <= Number(filterMaxPrice) : true;
      const matchStatus = filterStatus ? product.status === filterStatus : true;

      return matchCategory && matchPrice && matchStatus;
    });
  }, [products, filterCategory, filterMaxPrice, filterStatus]);

  const handleOpenCreateModal = () => {
    setProductToEdit(null);
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (product: Product) => {
    setProductToEdit(product);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setProductToEdit(null);
    setIsModalOpen(false);
  };

  const handleDelete = async (id: string, name: string) => {
    if (window.confirm(`Tem certeza que deseja excluir o produto "${name}"?`)) {
      try {
        await removeProduct(id);
      } catch (err) {
        alert("Não foi possível excluir o produto. Tente novamente.");
      }
    }
  };

  if (loading) return <p className="loading-text">Carregando produtos...</p>;
  if (error) return <p className="error-text">{error}</p>;

  return (
    <div className="product-list-container">
      <header className="list-header">
        <h2>Lista de Produtos</h2>
        <button className="add-product-btn" onClick={handleOpenCreateModal}>
          + Novo Produto
        </button>
      </header>

      <div className="filters-container">
        <div className="filter-group">
          <label htmlFor="category">Categoria</label>
          <select 
            id="category" 
            value={filterCategory} 
            onChange={(e) => setFilterCategory(e.target.value)}
          >
            <option value="">Todas</option>
            {uniqueCategories.map((category) => (
              <option key={category} value={category}>{category}</option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label htmlFor="price">Preço Máximo</label>
          <input
            type="number"
            id="price"
            placeholder="Ex: 500"
            value={filterMaxPrice}
            onChange={(e) => setFilterMaxPrice(e.target.value ? Number(e.target.value) : "")}
          />
        </div>

        <div className="filter-group">
          <label htmlFor="status">Status</label>
          <select 
            id="status" 
            value={filterStatus} 
            onChange={(e) => setFilterStatus(e.target.value)}
          >
            <option value="">Todos</option>
            <option value="Ativo">Ativo</option>
            <option value="Inativo">Inativo</option>
          </select>
        </div>
      </div>
      
      <div className="product-grid">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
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
                <button 
                  className="edit-btn" 
                  onClick={() => handleOpenEditModal(product)}
                >
                  Editar
                </button>
                <button 
                  className="delete-btn"
                  onClick={() => handleDelete(product.id, product.name)}
                >
                  Excluir
                </button>
              </div>
            </div>
          ))
        ) : (
          <p className="no-results">Nenhum produto encontrado com estes filtros.</p>
        )}
      </div>

      {isModalOpen && (
        <ProductForm productToEdit={productToEdit} onClose={handleCloseModal} />
      )}
    </div>
  );
};
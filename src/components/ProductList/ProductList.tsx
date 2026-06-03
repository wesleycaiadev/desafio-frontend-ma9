import { useEffect, useState, useMemo } from "react";
import { useProductStore } from "../../store/useProductStore";
import { ProductForm } from "../ProductForm/ProductForm";
import type { Product } from "../../types/Product";
import "./ProductList.scss";

const PlaceholderIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ opacity: 0.3 }}>
    <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
    <circle cx="8.5" cy="8.5" r="1.5"></circle>
    <polyline points="21 15 16 10 5 21"></polyline>
  </svg>
);

function getCategoryClass(category: string): string {
  const map: Record<string, string> = {
    "Eletrônicos": "cat-eletronicos",
    "Moda": "cat-moda",
    "Casa": "cat-casa",
    "Beleza": "cat-beleza",
    "Esporte": "cat-esporte",
    "Alimentação": "cat-alimentacao",
  };
  return map[category] || "cat-default";
}

function formatCurrency(value: number): string {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(value);
}

type SortOption = "default" | "price-asc" | "price-desc" | "name-asc" | "name-desc";
type ViewMode = "cards" | "list";

export const ProductList = () => {
  const { products, loading, error, fetchProducts, removeProduct } = useProductStore();

  const [search, setSearch] = useState("");
  const [filterCategory, setFilterCategory] = useState("");
  const [priceMin, setPriceMin] = useState<number | "">("");
  const [priceMax, setPriceMax] = useState<number | "">("");
  const [filterStatus, setFilterStatus] = useState<string>("");
  const [sortBy, setSortBy] = useState<SortOption>("default");
  const [viewMode, setViewMode] = useState<ViewMode>("list");

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [productToEdit, setProductToEdit] = useState<Product | null>(null);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const categoryStats = useMemo(() => {
    const counts: Record<string, number> = {};
    products.forEach((p) => {
      counts[p.category] = (counts[p.category] || 0) + 1;
    });
    return counts;
  }, [products]);

  const filteredProducts = useMemo(() => {
    let result = products.filter((product) => {
      const matchSearch = search
        ? product.name.toLowerCase().includes(search.toLowerCase()) ||
          (product.description || "").toLowerCase().includes(search.toLowerCase())
        : true;
      const matchCategory = filterCategory ? product.category === filterCategory : true;
      const matchPriceMin = priceMin !== "" ? product.price >= Number(priceMin) : true;
      const matchPriceMax = priceMax !== "" ? product.price <= Number(priceMax) : true;
      const matchStatus = filterStatus !== "" ? product.status === filterStatus : true;
      
      return matchSearch && matchCategory && matchPriceMin && matchPriceMax && matchStatus;
    });

    switch (sortBy) {
      case "price-asc":
        result = [...result].sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        result = [...result].sort((a, b) => b.price - a.price);
        break;
      case "name-asc":
        result = [...result].sort((a, b) => a.name.localeCompare(b.name));
        break;
      case "name-desc":
        result = [...result].sort((a, b) => b.name.localeCompare(a.name));
        break;
    }

    return result;
  }, [products, search, filterCategory, priceMin, priceMax, sortBy]);

  const hasActiveFilters = search || filterCategory || priceMin !== "" || priceMax !== "" || filterStatus !== "" || sortBy !== "default";

  const handleClearFilters = () => {
    setSearch("");
    setFilterCategory("");
    setPriceMin("");
    setPriceMax("");
    setFilterStatus("");
    setSortBy("default");
  };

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
    if (window.confirm(`Tem certeza que deseja excluir "${name}"?`)) {
      try {
        await removeProduct(id);
      } catch {
        alert("Não foi possível excluir o produto.");
      }
    }
  };

  const maxStock = useMemo(() => {
    return Math.max(...products.map((p) => p.stock || 0), 1);
  }, [products]);

  const getStockInfo = (stock: number | undefined) => {
    const s = stock ?? 0;
    if (s === 0) return { label: "Esgotado", className: "stock-empty", percent: 0 };
    if (s <= 5) return { label: `${s} un.`, className: "stock-low", percent: (s / maxStock) * 100 };
    if (s <= 20) return { label: `${s} un.`, className: "stock-medium", percent: (s / maxStock) * 100 };
    return { label: `${s} un.`, className: "stock-high", percent: (s / maxStock) * 100 };
  };

  if (loading) {
    return (
      <div className="loading-state">
        <div className="loading-spinner" />
        <p>Carregando produtos...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-state">
        <span className="error-icon">⚠️</span>
        <p>{error}</p>
        <button onClick={() => fetchProducts()} className="retry-btn">
          Tentar novamente
        </button>
      </div>
    );
  }

  return (
    <div className="product-list-container">
      {}
      <div className="page-header">
        <div className="page-header-left">
          <span className="page-breadcrumb">— CATÁLOGO DE PRODUTOS</span>
          <h1 className="page-title">Produtos</h1>
        </div>
        <div className="page-header-right">
          <button className="btn-add" onClick={handleOpenCreateModal}>
            <span className="btn-add-icon">+</span>
            Novo Produto
          </button>
        </div>
      </div>

      {}
      <div className="category-tabs">
        <button
          className={`tab-item ${filterCategory === "" ? "active" : ""}`}
          onClick={() => setFilterCategory("")}
        >
          <span className="tab-count">{products.length}</span>
          Todos
        </button>
        {Object.entries(categoryStats).map(([cat, count]) => (
          <button
            key={cat}
            className={`tab-item ${filterCategory === cat ? "active" : ""}`}
            onClick={() => setFilterCategory(filterCategory === cat ? "" : cat)}
          >
            <span className="tab-count">{count}</span>
            {cat}
          </button>
        ))}
      </div>

      {}
      <div className="filters-bar">
        <div className="filters-left">
          <div className="search-wrapper">
            <span className="search-icon">🔍</span>
            <input
              type="text"
              placeholder="Buscar produto..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="search-input"
              id="product-search"
            />
          </div>

          <div className="price-range">
            <span className="price-label">R$</span>
            <input
              type="number"
              placeholder="Mín"
              value={priceMin}
              onChange={(e) => setPriceMin(e.target.value ? Number(e.target.value) : "")}
              className="price-input"
              id="price-min"
            />
            <span className="price-separator">—</span>
            <input
              type="number"
              placeholder="Máx"
              value={priceMax}
              onChange={(e) => setPriceMax(e.target.value ? Number(e.target.value) : "")}
              className="price-input"
              id="price-max"
            />
          </div>

          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="sort-select"
            id="status-select"
          >
            <option value="">Status (Todos)</option>
            <option value="Ativo">Ativo</option>
            <option value="Inativo">Inativo</option>
          </select>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortOption)}
            className="sort-select"
            id="sort-select"
          >
            <option value="default">Ordenar</option>
            <option value="price-asc">Preço crescente</option>
            <option value="price-desc">Preço decrescente</option>
            <option value="name-asc">Nome A–Z</option>
            <option value="name-desc">Nome Z–A</option>
          </select>
        </div>

        <div className="filters-right">
          {hasActiveFilters && (
            <button className="btn-clear" onClick={handleClearFilters}>
              ✕ Limpar
            </button>
          )}

          <div className="view-toggle">
            <button
              className={`toggle-btn ${viewMode === "cards" ? "active" : ""}`}
              onClick={() => setViewMode("cards")}
              title="Visualizar em cards"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                <rect x="1" y="1" width="6" height="6" rx="1"/>
                <rect x="9" y="1" width="6" height="6" rx="1"/>
                <rect x="1" y="9" width="6" height="6" rx="1"/>
                <rect x="9" y="9" width="6" height="6" rx="1"/>
              </svg>
            </button>
            <button
              className={`toggle-btn ${viewMode === "list" ? "active" : ""}`}
              onClick={() => setViewMode("list")}
              title="Visualizar em lista"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                <rect x="1" y="2" width="14" height="2" rx="0.5"/>
                <rect x="1" y="7" width="14" height="2" rx="0.5"/>
                <rect x="1" y="12" width="14" height="2" rx="0.5"/>
              </svg>
            </button>
          </div>

          <span className="results-count">{filteredProducts.length} resultados</span>
        </div>
      </div>

      {}
      {filteredProducts.length === 0 ? (
        <div className="empty-state">
          <span className="empty-icon">📭</span>
          <p className="empty-title">Nenhum produto encontrado</p>
          <p className="empty-text">Tente ajustar os filtros ou adicione um novo produto.</p>
        </div>
      ) : viewMode === "list" ? (
        
        <div className="table-wrapper">
          <table className="product-table">
            <thead>
              <tr>
                <th className="th-product">Produto</th>
                <th className="th-category">Categoria</th>
                <th className="th-price">Preço</th>
                <th className="th-stock">Estoque</th>
                <th className="th-status">Status</th>
                <th className="th-actions">Ações</th>
              </tr>
            </thead>
            <tbody>
              {filteredProducts.map((product, idx) => {
                const stockInfo = getStockInfo(product.stock);
                return (
                  <tr key={product.id} className="table-row" style={{ animationDelay: `${idx * 30}ms` }}>
                    <td className="td-product">
                      <div className="product-info">
                        {product.imageUrl ? (
                          <img src={product.imageUrl} alt={product.name} className="product-thumb" />
                        ) : (
                          <div className="product-thumb-placeholder">
                            <PlaceholderIcon />
                          </div>
                        )}
                        <div className="product-text">
                          <span className="product-name">{product.name}</span>
                          {product.description && (
                            <span className="product-desc">{product.description}</span>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="td-category">
                      <span className={`category-badge ${getCategoryClass(product.category)}`}>
                        {product.category}
                      </span>
                    </td>
                    <td className="td-price">
                      {formatCurrency(product.price)}
                    </td>
                    <td className="td-stock">
                      <div className="stock-cell">
                        <div className="stock-bar-bg">
                          <div
                            className={`stock-bar-fill ${stockInfo.className}`}
                            style={{ width: `${Math.min(stockInfo.percent, 100)}%` }}
                          />
                        </div>
                        <span className={`stock-label ${stockInfo.className}`}>
                          {stockInfo.label}
                        </span>
                      </div>
                    </td>
                    <td className="td-status">
                      <span className={`status-dot ${product.status === "Ativo" ? "active" : "inactive"}`} />
                      <span className={`status-text ${product.status === "Ativo" ? "active" : "inactive"}`}>
                        {product.status}
                      </span>
                    </td>
                    <td className="td-actions">
                      <button
                        className="action-btn edit"
                        onClick={() => handleOpenEditModal(product)}
                        title="Editar"
                      >
                        ✏️
                      </button>
                      <button
                        className="action-btn delete"
                        onClick={() => handleDelete(product.id, product.name)}
                        title="Excluir"
                      >
                        🗑️
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      ) : (
        
        <div className="product-grid">
          {filteredProducts.map((product, idx) => {
            const stockInfo = getStockInfo(product.stock);
            return (
              <div
                key={product.id}
                className="product-card"
                style={{ animationDelay: `${idx * 40}ms` }}
              >
                <div className="card-top">
                  <span className="card-number">{String(idx + 1).padStart(2, "0")}</span>
                  <span className={`card-status-badge ${product.status === "Ativo" ? "active" : "inactive"}`}>
                    <span className="status-dot-small" />
                    {product.status}
                  </span>
                </div>

                <div className="card-visual">
                  {product.imageUrl ? (
                    <img src={product.imageUrl} alt={product.name} className="card-image" />
                  ) : (
                    <div className="card-image-placeholder">
                      <PlaceholderIcon />
                    </div>
                  )}
                </div>

                <span className={`category-badge ${getCategoryClass(product.category)}`}>
                  {product.category}
                </span>

                <h3 className="card-name">{product.name}</h3>
                {product.description && (
                  <p className="card-desc">{product.description}</p>
                )}

                <span className="card-price">{formatCurrency(product.price)}</span>

                <div className="card-stock">
                  <div className="stock-bar-bg">
                    <div
                      className={`stock-bar-fill ${stockInfo.className}`}
                      style={{ width: `${Math.min(stockInfo.percent, 100)}%` }}
                    />
                  </div>
                  <span className={`stock-label ${stockInfo.className}`}>
                    {stockInfo.label}
                  </span>
                </div>

                <div className="card-actions">
                  <button className="action-btn edit" onClick={() => handleOpenEditModal(product)} title="Editar">
                    ✏️
                  </button>
                  <button className="action-btn delete" onClick={() => handleDelete(product.id, product.name)} title="Excluir">
                    🗑️
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {}
      {isModalOpen && (
        <ProductForm productToEdit={productToEdit} onClose={handleCloseModal} />
      )}
    </div>
  );
};

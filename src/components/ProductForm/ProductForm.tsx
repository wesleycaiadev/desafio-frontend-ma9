import React, { useState } from "react";
import { useProductStore } from "../../store/useProductStore";
import type { Product, ProductFormData } from "../../types/Product";
import "./ProductForm.scss";

interface ProductFormProps {
  productToEdit?: Product | null;
  onClose: () => void;
}

export const ProductForm = ({ productToEdit, onClose }: ProductFormProps) => {
  const { addProduct, editProduct } = useProductStore();

  const [formData, setFormData] = useState<ProductFormData>({
    name: productToEdit?.name || "",
    category: productToEdit?.category || "",
    price: productToEdit?.price || 0,
    status: productToEdit?.status || "Ativo",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = "O nome do produto é obrigatório.";
    }
    if (!formData.category.trim()) {
      newErrors.category = "A categoria é obrigatória.";
    }
    if (formData.price <= 0) {
      newErrors.price = "O preço deve ser maior que zero.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!validate()) return;

    setIsSubmitting(true);
    setErrors((prev) => {
      const { submit, ...rest } = prev;
      return rest;
    });

    try {
      if (productToEdit) {
        await editProduct(productToEdit.id, formData);
      } else {
        await addProduct(formData);
      }
      onClose();
    } catch (err) {
      setErrors((prev) => ({
        ...prev,
        submit: "Erro na comunicação com o servidor. Tente novamente.",
      }));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <header className="modal-header">
          <h2>{productToEdit ? "Editar Produto" : "Novo Produto"}</h2>
          <button className="close-btn" onClick={onClose} aria-label="Fechar">
            &times;
          </button>
        </header>

        <form onSubmit={handleSubmit} className="product-form">
          <div className="form-group">
            <label htmlFor="name">Nome do Produto</label>
            <input
              type="text"
              id="name"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              className={errors.name ? "error-input" : ""}
            />
            {errors.name && (
              <span className="error-message">{errors.name}</span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="category">Categoria</label>
            <input
              type="text"
              id="category"
              placeholder="Ex: Eletrônicos, Móveis..."
              value={formData.category}
              onChange={(e) =>
                setFormData({ ...formData, category: e.target.value })
              }
              className={errors.category ? "error-input" : ""}
            />
            {errors.category && (
              <span className="error-message">{errors.category}</span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="price">Preço (R$)</label>
            <input
              type="number"
              id="price"
              step="0.01"
              value={formData.price || ""}
              onChange={(e) =>
                setFormData({ ...formData, price: Number(e.target.value) })
              }
              className={errors.price ? "error-input" : ""}
            />
            {errors.price && (
              <span className="error-message">{errors.price}</span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="status">Status</label>
            <select
              id="status"
              value={formData.status}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  status: e.target.value as "Ativo" | "Inativo",
                })
              }
            >
              <option value="Ativo">Ativo</option>
              <option value="Inativo">Inativo</option>
            </select>
          </div>

          {errors.submit && (
            <div
              className="error-message submit-error"
              style={{ textAlign: "right", margin: "10px 0" }}
            >
              {errors.submit}
            </div>
          )}

          <footer className="form-actions">
            <button type="button" className="cancel-btn" onClick={onClose}>
              Cancelar
            </button>
            <button type="submit" className="save-btn" disabled={isSubmitting}>
              {isSubmitting ? "Salvando..." : "Salvar"}
            </button>
          </footer>
        </form>
      </div>
    </div>
  );
};

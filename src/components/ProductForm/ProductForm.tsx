import React, { useState, useRef } from "react";
import { useProductStore } from "../../store/useProductStore";
import type { Product, ProductFormData } from "../../types/Product";
import "./ProductForm.scss";

interface ProductFormProps {
  productToEdit?: Product | null;
  onClose: () => void;
}

const CATEGORIES = [
  "Eletrônicos",
  "Moda",
  "Casa",
  "Beleza",
  "Esporte",
  "Alimentação",
];

export const ProductForm = ({ productToEdit, onClose }: ProductFormProps) => {
  const { addProduct, editProduct } = useProductStore();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [formData, setFormData] = useState<ProductFormData>({
    name: productToEdit?.name || "",
    description: productToEdit?.description || "",
    category: productToEdit?.category || "Eletrônicos",
    price: productToEdit?.price || 0,
    stock: productToEdit?.stock ?? 0,
    status: productToEdit?.status || "Ativo",
    imageUrl: productToEdit?.imageUrl || "",
  });

  const [imagePreview, setImagePreview] = useState<string | null>(
    productToEdit?.imageUrl || null,
  );
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setErrors((prev) => ({
        ...prev,
        imageUrl: "O arquivo precisa ser uma imagem (JPG, PNG, WEBP).",
      }));
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setErrors((prev) => ({
        ...prev,
        imageUrl: "A imagem não pode ultrapassar 5 MB.",
      }));
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      const base64 = reader.result as string;
      setImagePreview(base64);
      setFormData((prev) => ({ ...prev, imageUrl: base64 }));
      setErrors((prev) => {
        const { imageUrl, ...rest } = prev;
        return rest;
      });
    };
    reader.readAsDataURL(file);
  };

  const handleRemoveImage = () => {
    setImagePreview(null);
    setFormData((prev) => ({ ...prev, imageUrl: "" }));
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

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
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal-content">
        <header className="modal-header">
          <h2>{productToEdit ? "Editar Produto" : "Novo Produto"}</h2>
          <button className="close-btn" onClick={onClose} aria-label="Fechar">
            &times;
          </button>
        </header>

        <form onSubmit={handleSubmit} className="product-form">
          {}
          <div className="form-group">
            <label htmlFor="name">Nome do Produto</label>
            <input
              type="text"
              id="name"
              placeholder="Ex: Fone NC-Pro X3"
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

          {}
          <div className="form-group">
            <label htmlFor="description">Descrição curta</label>
            <input
              type="text"
              id="description"
              placeholder="Ex: Noise cancelling, 30h bateria"
              value={formData.description || ""}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
            />
          </div>

          {}
          <div className="form-group">
            <label htmlFor="category">Categoria</label>
            <select
              id="category"
              value={formData.category}
              onChange={(e) =>
                setFormData({ ...formData, category: e.target.value })
              }
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          {}
          <div className="form-group">
            <label>Foto do Produto <span className="label-optional">(opcional)</span></label>
            <div
              className={`image-upload-area ${errors.imageUrl ? "error-input" : ""}`}
              onClick={() => fileInputRef.current?.click()}
            >
              {imagePreview ? (
                <div className="image-preview-wrapper">
                  <img src={imagePreview} alt="Preview" />
                  <button
                    type="button"
                    className="remove-image-btn"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleRemoveImage();
                    }}
                  >
                    ✕
                  </button>
                </div>
              ) : (
                <div className="upload-placeholder">
                  <span className="upload-icon">📷</span>
                  <span>Clique para selecionar uma imagem</span>
                  <span className="upload-hint">JPG, PNG ou WEBP — máx. 5 MB</span>
                </div>
              )}
              <input
                ref={fileInputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={handleFileChange}
                style={{ display: "none" }}
              />
            </div>
            {errors.imageUrl && (
              <span className="error-message">{errors.imageUrl}</span>
            )}
          </div>

          {}
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="price">Preço (R$)</label>
              <input
                type="number"
                id="price"
                step="0.01"
                placeholder="0,00"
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
              <label htmlFor="stock">Estoque</label>
              <input
                type="number"
                id="stock"
                min="0"
                placeholder="0"
                value={formData.stock ?? ""}
                onChange={(e) =>
                  setFormData({ ...formData, stock: e.target.value ? Number(e.target.value) : 0 })
                }
              />
            </div>
          </div>

          {}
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
            <div className="error-message submit-error">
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

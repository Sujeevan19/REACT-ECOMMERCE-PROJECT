import React from 'react';
import { useCart } from './contexts/CartContext';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart(product);
  };

  return (
    <div className="card product-card h-100 border-0 shadow-sm">
      <img 
        src={product.image} 
        alt={product.name}
        className="product-image"
      />
      <div className="card-body d-flex flex-column">
        <h5 className="card-title text-truncate">{product.name}</h5>
        <p className="card-text text-muted small">
          <span className="badge bg-info me-2">{product.category}</span>
        </p>
        <p className="card-text flex-grow-1">{product.description}</p>
        <div className="d-flex justify-content-between align-items-center">
          <span className="product-price">${product.price}</span>
          <button 
            className="btn btn-primary btn-sm"
            onClick={handleAddToCart}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;

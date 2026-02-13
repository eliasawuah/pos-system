import React from 'react';

const ProductCard = ({ product, onAdd }) => {
  return (
    <div className="card text-center p-3 menu-card mb-3">
      <h6>{product.name}</h6>
      <p className="text-muted">GHS {product.price.toFixed(2)}</p>
      <button className="btn btn-sm btn-primary" onClick={() => onAdd(product)}>
        Add
      </button>
    </div>
  );
};

export default ProductCard;

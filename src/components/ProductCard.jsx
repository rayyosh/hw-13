import React, { useState } from 'react';
import './ProductCard.css';

const ProductCard = ({ title, price, tag, image }) => {
  const [liked, setLiked] = useState(false);

  return (
    <div className="product-card">
      <div className="card-image-box">
        {tag && <span className="card-tag">{tag}</span>}
        <button
          className={`like-btn ${liked ? 'active' : ''}`}
          onClick={() => setLiked(!liked)}
          aria-label="В избранное"
        >
          ♥
        </button>
        <img src={image} alt={title} className="card-image" />
      </div>

      <div className="card-info">
        <h3 className="card-title">{title}</h3>
        <div className="card-bottom">
          <span className="card-price">{price}</span>
          <button className="card-btn">В корзину</button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
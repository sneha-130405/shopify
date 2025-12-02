import React from 'react';
import './ProductList.css';

const products = [
  {
    name: 'MoltonRox Premium T-Shirt',
    image: 'https://pioneereventshq.com/wp-content/uploads/2024/06/N63-CENTERPIECES.jpg',
    price: '₹499',
    description: 'High quality cotton, modern fit, company branded.'
  },
  {
    name: 'MoltonRox Water Bottle',
    image: 'https://pioneereventshq.com/wp-content/uploads/2024/06/N62-CENTERPIECES.jpg',
    price: '₹299',
    description: 'Stainless steel, keeps drinks cold/hot, logo printed.'
  },
  {
    name: 'MoltonRox Notebook',
    image: 'https://pioneereventshq.com/wp-content/uploads/2024/06/N44-CENTERPIECES.jpg',
    price: '₹199',
    description: 'A5 size, 100 pages, soft cover, company branding.'
  }
];

function ProductList() {
  // Placeholder image for missing images
  const placeholder = 'https://via.placeholder.com/120?text=No+Image';
  return (
    <section className="product-list-section" style={{ minHeight: '60vh' }}>
      <h2>Our Products</h2>
      <div className="product-list">
        {products.map((product, idx) => (
          <div key={idx} className="product-card">
            <img
              src={product.image}
              alt={product.name}
              className="product-image"
              onError={e => { e.target.onerror = null; e.target.src = placeholder; }}
            />
            <h3>{product.name}</h3>
            <p className="product-desc">{product.description}</p>
            <div className="product-price">{product.price}</div>
            <button className="product-cart-btn">Add to Cart</button>
          </div>
        ))}
      </div>
    </section>
  );
}

export default ProductList;

import { useCart } from '../contexts/CartContext';
import { useAuth } from '../contexts/AuthContext';
import './ProductCard.css';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const { API_BASE } = useAuth();

  const handleAddToCart = () => {
    addToCart(product);
  };

  // Construct the full image URL
  const getImageUrl = () => {
    if (!product.image) return null;
    // If it's already a full URL, return as is
    if (product.image.startsWith('http')) return product.image;
    // Otherwise, construct the full URL
    return `${API_BASE}${product.image}`;
  };

  return (
    <div className="product-card">
      <div className="product-image">
        {product.image ? (
          <img src={getImageUrl()} alt={product.name} />
        ) : (
          <div className="product-placeholder">
            <span>📦</span>
          </div>
        )}
      </div>
      <div className="product-info">
        <h3 className="product-name">{product.name}</h3>
        <p className="product-description">{product.description}</p>
        <div className="product-price">${product.price}</div>
        <button 
          onClick={handleAddToCart}
          className="add-to-cart-btn"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;


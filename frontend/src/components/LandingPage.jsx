
import { Link } from 'react-router-dom';
import './LandingPage.css';

const LandingPage = () => {
  return (
    <div className="landing-page">
      <div className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">
            Welcome to <span className="highlight">StoreApp</span>
          </h1>
          <p className="hero-subtitle">
            Discover amazing products at unbeatable prices. 
            Shop with confidence and enjoy fast delivery.
          </p>
          <div className="hero-buttons">
            <Link to="/products" className="btn btn-primary">
              Explore Products
            </Link>
            <Link to="/signup" className="btn btn-secondary">
              Get Started
            </Link>
          </div>
        </div>
        <div className="hero-image">
          <div className="hero-placeholder">
            <img 
              src="/images/bag.jpg" 
              alt="Shopping illustration" 
              className="shopping-icon"
            />
          </div>
        </div>
      </div>

      <div className="features-section">
        <div className="container">
          <h2 className="section-title">Why Choose StoreApp?</h2>
          
          {/* Product Banner */}
          <div className="product-banner">
            <div className="banner-content">
              <h1>Discover Amazing Products</h1>
              <p>Shop from thousands of products across multiple categories at unbeatable prices</p>
              <div className="banner-stats">
                <div className="stat">
                  <span className="stat-number">1000+</span>
                  <span className="stat-label">Products</span>
                </div>
                <div className="stat">
                  <span className="stat-number">6</span>
                  <span className="stat-label">Categories</span>
                </div>
                <div className="stat">
                  <span className="stat-number">24/7</span>
                  <span className="stat-label">Support</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">
                <img src="/images/delivery.jpg" alt="Fast delivery" />
              </div>
              <h3>Fast Delivery</h3>
              <p>Get your orders delivered within 2-3 business days with our express shipping.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <img src="/images/security.jpg" alt="Secure payment" />
              </div>
              <h3>Secure Payment</h3>
              <p>Your payment information is encrypted and secure with our advanced security measures.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <img src="/images/quality.jpg" alt="Quality guarantee" />
              </div>
              <h3>Quality Guarantee</h3>
              <p>We ensure all our products meet the highest quality standards before shipping.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <img src="/images/returns.jpg" alt="Easy returns" />
              </div>
              <h3>Easy Returns</h3>
              <p>Not satisfied? Return your purchase within 30 days for a full refund.</p>
            </div>
          </div>
        </div>
      </div>

      <div className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h2>Ready to Start Shopping?</h2>
            <p>Join thousands of satisfied customers and discover amazing products today!</p>
            <Link to="/products" className="btn btn-large">
              Start Shopping Now
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;


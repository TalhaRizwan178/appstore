import { useState, useEffect } from 'react';
import ProductCard from './ProductCard';
import { useAuth } from '../contexts/AuthContext';
import './ProductPage.css';

const ProductPage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('name');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [categories, setCategories] = useState([]);
  const [currentSlide, setCurrentSlide] = useState(0);

  const { API_BASE, getAuthHeaders } = useAuth();

  // Offer images for carousel
  const offerImages = [
    {
      id: 1,
      image: '/images/Specialoffer1.jpg',
      
    },
    {
      id: 2,
      image: '/images/Specialoffer2.jpg',
      
    },
    {
      id: 3,
      image: '/images/Specialoffer3.jpg',
      
    },
    {
      id: 4,
      image: '/images/Specialoffer4.jpg',
      
    },
    {
      id: 5,
      image: '/images/Specialoffer5.jpg',
      
    }
  ];

  // Auto-advance carousel
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prevSlide) => 
        prevSlide === offerImages.length - 1 ? 0 : prevSlide + 1
      );
    }, 4000); // Change slide every 4 seconds

    return () => clearInterval(interval);
  }, [offerImages.length]);

  const nextSlide = () => {
    setCurrentSlide(currentSlide === offerImages.length - 1 ? 0 : currentSlide + 1);
  };

  const prevSlide = () => {
    setCurrentSlide(currentSlide === 0 ? offerImages.length - 1 : currentSlide - 1);
  };

  // Fetch products and categories from API
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);

        // Fetch products and categories in parallel
        const [productsResponse, categoriesResponse] = await Promise.all([
          fetch(`${API_BASE}/api/products?limit=100`),
          fetch(`${API_BASE}/api/categories?includeProductCount=true`)
        ]);

        if (!productsResponse.ok || !categoriesResponse.ok) {
          throw new Error('Failed to fetch data');
        }

        const productsData = await productsResponse.json();
        const categoriesData = await categoriesResponse.json();

        if (productsData.success) {
          setProducts(productsData.data);
        } else {
          throw new Error(productsData.message || 'Failed to fetch products');
        }

        if (categoriesData.success) {
          // Add "All Products" category
          const allCategories = [
            { id: 'all', name: 'All Products', icon: '🛍️', description: 'Browse all products' },
            ...categoriesData.data
          ];
          setCategories(allCategories);
        } else {
          throw new Error(categoriesData.message || 'Failed to fetch categories');
        }
      } catch (err) {
        console.error('Error fetching data:', err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [API_BASE]);

  const filteredProducts = products
    .filter(product => {
      const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (product.description || '').toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === 'all' || 
        (product.category && product.category.id === selectedCategory);
      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'price-low':
          return a.price - b.price;
        case 'price-high':
          return b.price - a.price;
        case 'name':
        default:
          return a.name.localeCompare(b.name);
      }
    });

  if (loading) {
    return (
      <div className="product-page">
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p>Loading products...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="product-page">
      <div className="container">
        {/* Product Banner Carousel */}
        <div className="product-banner">
          <div className="carousel-container">
            <div className="carousel-slides">
              {offerImages.map((offer, index) => (
                <div
                  key={offer.id}
                  className={`carousel-slide ${index === currentSlide ? 'active' : ''}`}
                >
                  <img src={offer.image} alt={offer.title} />
                </div>
              ))}
            </div>
            
            {/* Carousel Controls */}
            <button className="carousel-btn prev" onClick={prevSlide}>
              &#8249;
            </button>
            <button className="carousel-btn next" onClick={nextSlide}>
              &#8250;
            </button>
            
            {/* Carousel Indicators */}
            <div className="carousel-indicators">
              {offerImages.map((_, index) => (
                <button
                  key={index}
                  className={`indicator ${index === currentSlide ? 'active' : ''}`}
                  onClick={() => setCurrentSlide(index)}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Filters Section */}
        <div className="filters-section">
          <div className="search-container">
            <input
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </div>
          
          <div className="sort-container">
            <label htmlFor="sort-select">Sort by:</label>
            <select
              id="sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="sort-select"
            >
              <option value="name">Name (A-Z)</option>
              <option value="price-low">Price (Low to High)</option>
              <option value="price-high">Price (High to Low)</option>
            </select>
          </div>
        </div>

        {/* Categories Section */}
        <div className="categories-section">
          <h2>Shop by Category</h2>
          <div className="categories-grid">
            {categories.map(category => (
              <button
                key={category.id}
                className={`category-card ${selectedCategory === category.id ? 'active' : ''}`}
                onClick={() => setSelectedCategory(category.id)}
              >
                <span className="category-icon">{category.icon}</span>
                <span className="category-name">{category.name}</span>
                {category.productCount !== undefined && (
                  <span className="product-count">({category.productCount})</span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Products Grid */}
        <div className="products-section">
          <div className="section-header">
            <h3>
              {selectedCategory === 'all' 
                ? 'All Products' 
                : categories.find(cat => cat.id === selectedCategory)?.name
              }
            </h3>
            <span className="product-count">
              {filteredProducts.length} product{filteredProducts.length !== 1 ? 's' : ''}
            </span>
          </div>

          <div className="products-grid">
            {filteredProducts.length > 0 ? (
              filteredProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))
            ) : (
              <div className="no-products">
                <h3>No products found</h3>
                <p>Try adjusting your search terms or category filters</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductPage;
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useCart } from '../contexts/CartContext';
import './Navbar.css';

const Navbar = () => {
  const { user, isAdmin, logout } = useAuth();
  const { getTotalItems } = useCart();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          <h2>StoreApp</h2>
        </Link>
        
        <div className="navbar-menu">
          {!user ? (
            // Guest user menu
            <>
              <Link to="/products" className="navbar-link">
                Explore Products
              </Link>
              <Link to="/login" className="navbar-link">
                Login
              </Link>
              <Link to="/signup" className="navbar-link">
                Sign Up
              </Link>
            </>
          ) : (
            // Authenticated user menu
            <>
              {!isAdmin && (
                <>
                  <Link to="/products" className="navbar-link">
                    Explore Products
                  </Link>
                  <Link to="/cart" className="navbar-link cart-link">
                    My Cart ({getTotalItems()})
                  </Link>
                  <Link to="/orders" className="navbar-link">
                    My Orders
                  </Link>
                </>
              )}
              {isAdmin && (
                <Link to="/admin" className="navbar-link admin-link">
                  Admin Panel
                </Link>
              )}
              <button onClick={handleLogout} className="navbar-button">
                Logout
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;


import { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import './Orders.css';

const Orders = () => {
  const { user, API_BASE } = useAuth();
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchOrders = async () => {
      const token = localStorage.getItem('token');
      if (!token) {
        navigate('/login');
        return;
      }

      // Check if we have last order data in localStorage for debugging
      try {
        const lastOrderData = localStorage.getItem('lastOrderData');
        if (lastOrderData) {
          console.log('Last order data from localStorage:', JSON.parse(lastOrderData));
        }
      } catch (e) {
        console.error('Error reading last order data:', e);
      }

      try {
        setLoading(true);
        setError(null);
        const resp = await fetch(`${API_BASE}/api/orders`, {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        const data = await resp.json();
        console.log('Orders API response:', data); // Debug log
        
        if (resp.ok && data.success) {
          // Ensure we have an array of orders
          const ordersData = Array.isArray(data.data) ? data.data : [];
          console.log('Processed orders data:', ordersData);
          
          // Log the structure of the first order if available
          if (ordersData.length > 0) {
            console.log('First order structure:', JSON.stringify(ordersData[0], null, 2));
            console.log('Order items structure:', ordersData[0].items);
          }
          
          setOrders(ordersData);
        } else {
          throw new Error(data.message || 'Failed to fetch orders');
        }
      } catch (e) {
        console.error('Error fetching orders:', e); // Debug log
        setError(e.message);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [API_BASE, navigate]);

  if (!user) {
    navigate('/login');
    return null;
  }

  if (loading) {
    return (
      <div className="orders-page">
        <div className="container">
          <div className="page-header">
            <h1>My Orders</h1>
            <p>Loading your orders...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="orders-page">
      <div className="container">
        <div className="page-header">
          <h1>My Orders</h1>
          <p>Track your order history and status</p>
        </div>

        {error ? (
          <div className="empty-orders">
            <div className="empty-icon">⚠️</div>
            <h3>Could not load orders</h3>
            <p>{error}</p>
          </div>
        ) : orders.length === 0 ? (
          <div className="empty-orders">
            <div className="empty-icon">📦</div>
            <h3>No orders yet</h3>
            <p>Start shopping to see your orders here</p>
            <button 
              onClick={() => navigate('/products')}
              className="btn btn-primary"
            >
              Start Shopping
            </button>
          </div>
        ) : (
          <div className="orders-list">
            {orders.map(order => (
              <div key={order.id} className="order-card">
                <div className="order-header">
                  <div className="order-info">
                    <h3>Order #{order.orderNumber || order.id}</h3>
                    <p className="order-date">
                      Placed on {new Date(order.createdAt).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </p>
                  </div>
                  <div className="order-status">
                    <span className={`status-badge ${order.status.toLowerCase()}`}>
                      {order.status}
                    </span>
                    <p className="order-total">${parseFloat(order.total).toFixed(2)}</p>
                  </div>
                </div>
                
                <div className="order-items">
                  <h4>Items:</h4>
                  {order.items && Array.isArray(order.items) && order.items.length > 0 ? (
                    order.items.map((item, index) => (
                      <div key={index} className="order-item">
                        <span className="item-name">{item.product?.name || 'Product'}</span>
                        <span className="item-quantity">Qty: {item.quantity}</span>
                        <span className="item-price">${parseFloat(item.price || 0).toFixed(2)}</span>
                      </div>
                    ))
                  ) : (
                    <p>No items available</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Orders;

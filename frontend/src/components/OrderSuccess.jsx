import { useLocation, useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
import './OrderSuccess.css';

const OrderSuccess = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const order = location.state?.order;

  useEffect(() => {
    if (!order) {
      navigate('/');
    }
  }, [order, navigate]);

  if (!order) {
    return null;
  }

  const handleContinueShopping = () => {
    navigate('/products');
  };

  const handleViewOrders = () => {
    // Store order in localStorage to help debug
    try {
      localStorage.setItem('lastOrderData', JSON.stringify(order));
    } catch (e) {
      console.error('Failed to store order data:', e);
    }
    // Navigate to orders page without passing state
    navigate('/orders');
  };

  // Format customer name from customerInfo
  const customerName = order.customerInfo ? 
    `${order.customerInfo.firstName} ${order.customerInfo.lastName}` : 
    'Customer';
  
  // Format shipping address from shippingAddress
  const shippingAddress = order.shippingAddress || {};

  return (
    <div className="order-success-page">
      <div className="order-success-container">
        <div className="success-icon">
          <div className="checkmark">
            <svg viewBox="0 0 52 52" className="checkmark-svg">
              <circle className="checkmark-circle" cx="26" cy="26" r="25" fill="none"/>
              <path className="checkmark-check" fill="none" d="m14.1 27.2l7.1 7.2 16.7-16.8"/>
            </svg>
          </div>
        </div>

        <div className="success-content">
          <h1>Order Confirmed!</h1>
          <p className="success-message">
            Thank you for your purchase! Your order has been successfully placed and is being processed.
          </p>
          
          <div className="order-details">
            <div className="detail-card">
              <h3>Order Information</h3>
              <div className="detail-row">
                <span className="detail-label">Order Number:</span>
                <span className="detail-value">#{order.orderNumber || order.id}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Order Date:</span>
                <span className="detail-value">
                  {new Date(order.createdAt).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit'
                  })}
                </span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Total Amount:</span>
                <span className="detail-value total-amount">${order.total.toFixed(2)}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Status:</span>
                <span className="detail-value status processing">{order.status}</span>
              </div>
            </div>

            <div className="detail-card">
              <h3>Shipping Information</h3>
              <div className="shipping-address">
                <p><strong>{customerName}</strong></p>
                <p>{shippingAddress.address}</p>
                <p>{shippingAddress.city}, {shippingAddress.state} {shippingAddress.zipCode}</p>
                <p>{shippingAddress.country}</p>
              </div>
            </div>

            <div className="detail-card">
              <h3>Order Items</h3>
              <div className="order-items">
                {order.items && Array.isArray(order.items) ? order.items.map((item, index) => (
                  <div key={index} className="order-item">
                    <div className="item-info">
                      <h4>{item.product ? item.product.name : 'Product'}</h4>
                      <p>Quantity: {item.quantity}</p>
                    </div>
                    <div className="item-price">
                      ${typeof item.price === 'number' ? (item.price * item.quantity).toFixed(2) : '0.00'}
                    </div>
                  </div>
                )) : <p>No items available</p>}
              </div>
            </div>
          </div>

          <div className="next-steps">
            <h3>What's Next?</h3>
            <div className="steps">
              <div className="step">
                <div className="step-icon">📧</div>
                <div className="step-content">
                  <h4>Confirmation Email</h4>
                  <p>You'll receive an order confirmation email at {order.customerInfo?.email}</p>
                </div>
              </div>
              <div className="step">
                <div className="step-icon">📦</div>
                <div className="step-content">
                  <h4>Processing & Shipping</h4>
                  <p>Your order will be processed and shipped within 1-2 business days</p>
                </div>
              </div>
              <div className="step">
                <div className="step-icon">🚚</div>
                <div className="step-content">
                  <h4>Delivery</h4>
                  <p>You'll receive tracking information once your order ships</p>
                </div>
              </div>
            </div>
          </div>

          <div className="action-buttons">
            <button onClick={handleContinueShopping} className="btn-secondary">
              Continue Shopping
            </button>
            <button onClick={handleViewOrders} className="btn-primary">
              View My Orders
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderSuccess;

const express = require('express');
const router = express.Router();
const {
  createOrder,
  getOrders,
  getOrderById,
  updateOrderStatus,
  cancelOrder
} = require('../controllers/orderController');
const {
  validateOrder,
  validateId,
  validatePagination
} = require('../middleware/validation');
const { authenticateToken, requireAdmin } = require('../middleware/auth');

// Protected routes
router.post('/', 
  authenticateToken, 
  validateOrder, 
  createOrder
);

router.get('/', 
  authenticateToken, 
  validatePagination, 
  getOrders
);

router.get('/:id', 
  authenticateToken, 
  validateId, 
  getOrderById
);

router.put('/:id/cancel', 
  authenticateToken, 
  validateId, 
  cancelOrder
);

// Admin routes
router.put('/:id/status', 
  authenticateToken, 
  requireAdmin, 
  validateId, 
  updateOrderStatus
);

module.exports = router;

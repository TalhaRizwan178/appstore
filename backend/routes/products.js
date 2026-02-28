const express = require('express');
const router = express.Router();
const {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  upload
} = require('../controllers/productController');
const {
  validateProduct,
  validateId,
  validatePagination
} = require('../middleware/validation');
const { authenticateToken, requireAdmin, optionalAuth } = require('../middleware/auth');

// Public routes
router.get('/', validatePagination, optionalAuth, getAllProducts);
router.get('/:id', validateId, optionalAuth, getProductById);

// Admin routes
router.post('/', 
  authenticateToken, 
  requireAdmin, 
  upload.single('image'), 
  validateProduct, 
  createProduct
);

router.put('/:id', 
  authenticateToken, 
  requireAdmin, 
  upload.single('image'), 
  validateId, 
  validateProduct, 
  updateProduct
);

router.delete('/:id', 
  authenticateToken, 
  requireAdmin, 
  validateId, 
  deleteProduct
);

module.exports = router;

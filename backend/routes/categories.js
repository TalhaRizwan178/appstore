const express = require('express');
const router = express.Router();
const {
  getAllCategories,
  getCategoryById,
  createCategory,
  updateCategory,
  deleteCategory
} = require('../controllers/categoryController');
const {
  validateCategory,
  validateId
} = require('../middleware/validation');
const { authenticateToken, requireAdmin, optionalAuth } = require('../middleware/auth');

// Public routes
router.get('/', optionalAuth, getAllCategories);
router.get('/:id', validateId, optionalAuth, getCategoryById);

// Admin routes
router.post('/', 
  authenticateToken, 
  requireAdmin, 
  validateCategory, 
  createCategory
);

router.put('/:id', 
  authenticateToken, 
  requireAdmin, 
  validateId, 
  validateCategory, 
  updateCategory
);

router.delete('/:id', 
  authenticateToken, 
  requireAdmin, 
  validateId, 
  deleteCategory
);

module.exports = router;

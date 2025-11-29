const express = require('express');
const router = express.Router();
const {
  createBook,
  getBookById,
  updateBook,
  deleteBook,
  listBooks,
  borrowBook,
  returnBook
} = require('../controllers/libraryController'); // corrected

const { authenticate } = require('../middleware/auth');
const { authorizeRoles } = require('../middleware/role');

// Catalog
router.get('/', authenticate, listBooks);
router.get('/:id', authenticate, getBookById);

// Admin-only CRUD
router.post('/', authenticate, authorizeRoles('Admin'), createBook);
router.put('/:id', authenticate, authorizeRoles('Admin'), updateBook);
router.delete('/:id', authenticate, authorizeRoles('Admin'), deleteBook);

// Borrow/Return
router.post('/:id/borrow', authenticate, authorizeRoles('Member', 'Admin'), borrowBook);
router.post('/:id/return', authenticate, authorizeRoles('Member', 'Admin'), returnBook);

module.exports = router;
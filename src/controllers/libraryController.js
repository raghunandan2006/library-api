const db = require('../database/memory');

function generateId(prefix = 'b') {
  return prefix + Math.random().toString(36).slice(2, 10);
}

// Admin: Create
function createBook(req, res, next) {
  try {
    const { title, author, genre, totalCopies } = req.body;
    if (!title || !author || !genre || !totalCopies) {
      return res.status(400).json({ message: 'title, author, genre, totalCopies required' });
    }

    const book = {
      id: generateId(),
      title,
      author,
      genre,
      totalCopies: Number(totalCopies),
      availableCopies: Number(totalCopies),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    db.books.push(book);
    res.status(201).json({ message: 'Book created', book });
  } catch (err) {
    next(err);
  }
}

// Get book by ID
function getBookById(req, res, next) {
  const book = db.books.find(b => b.id === req.params.id);
  if (!book) return res.status(404).json({ message: 'Book not found' });
  res.json({ book });
}

// Update book
function updateBook(req, res, next) {
  const book = db.books.find(b => b.id === req.params.id);
  if (!book) return res.status(404).json({ message: 'Book not found' });

  Object.assign(book, req.body, { updatedAt: new Date().toISOString() });
  res.json({ message: 'Book updated', book });
}

// Delete book
function deleteBook(req, res, next) {
  const idx = db.books.findIndex(b => b.id === req.params.id);
  if (idx === -1) return res.status(404).json({ message: 'Book not found' });

  db.books.splice(idx, 1);
  res.json({ message: 'Book deleted' });
}

// List books with filters + pagination
function listBooks(req, res, next) {
  let { author, genre, available, page = 1, limit = 10 } = req.query;
  let books = [...db.books];

  if (author) books = books.filter(b => b.author.toLowerCase().includes(author.toLowerCase()));
  if (genre) books = books.filter(b => b.genre.toLowerCase().includes(genre.toLowerCase()));
  if (available !== undefined) {
    books = books.filter(b => available === 'true' ? b.availableCopies > 0 : b.availableCopies === 0);
  }

  const start = (page - 1) * limit;
  const paginated = books.slice(start, start + Number(limit));

  res.json({
    meta: { page: Number(page), limit: Number(limit), total: books.length },
    data: paginated
  });
}

// Borrow book
function borrowBook(req, res, next) {
  const book = db.books.find(b => b.id === req.params.id);
  if (!book) return res.status(404).json({ message: 'Book not found' });
  if (book.availableCopies <= 0) return res.status(400).json({ message: 'No copies available' });

  book.availableCopies -= 1;
  res.json({ message: 'Book borrowed', book });
}

// Return book
function returnBook(req, res, next) {
  const book = db.books.find(b => b.id === req.params.id);
  if (!book) return res.status(404).json({ message: 'Book not found' });

  book.availableCopies += 1;
  res.json({ message: 'Book returned', book });
}

module.exports = {
  createBook,
  getBookById,
  updateBook,
  deleteBook,
  listBooks,
  borrowBook,
  returnBook
};
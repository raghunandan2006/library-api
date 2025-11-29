const bcrypt = require('bcryptjs');

// In-memory store
const db = {
  users: [],
  books: [],
  borrows: [] // { bookId, userId, borrowedAt, returnedAt }
};

// Seed an admin and a member for convenience
async function seed() {
  if (db.users.length === 0) {
    const adminPassword = await bcrypt.hash('admin123', 10);
    const memberPassword = await bcrypt.hash('member123', 10);

    db.users.push(
      {
        id: 'u1',
        name: 'Admin User',
        email: 'admin@library.com',
        passwordHash: adminPassword,
        role: 'Admin'
      },
      {
        id: 'u2',
        name: 'Member User',
        email: 'member@library.com',
        passwordHash: memberPassword,
        role: 'Member'
      }
    );
  }

  if (db.books.length === 0) {
    db.books.push(
      {
        id: 'b1',
        title: 'The Pragmatic Programmer',
        author: 'Andrew Hunt, David Thomas',
        genre: 'Technology',
        totalCopies: 3,
        availableCopies: 3,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      },
      {
        id: 'b2',
        title: '1984',
        author: 'George Orwell',
        genre: 'Fiction',
        totalCopies: 2,
        availableCopies: 2,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      }
    );
  }
}

seed();

module.exports = db;
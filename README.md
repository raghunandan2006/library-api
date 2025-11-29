A simple REST API for managing a library catalog with Admin and Member roles.

## Features
- JWT authentication
- Role-based authorization (Admin, Member)
- Admin: CRUD books
- Member: view, filter, paginate catalog; borrow/return books
- In-memory database (swap out later for real DB)

## Quick Start
1. Copy .env.example to .env and set secrets.
2. Install dependencies: npm install
3. Run dev: npm run dev or prod: npm start

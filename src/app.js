const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const { notFoundHandler } = require('./middleware/404handler');
const { errorHandler } = require('./middleware/errorHandler');

const userRoutes = require('./routes/userRoutes');
const libraryRoutes = require('./routes/libraryRoutes'); // corrected

const app = express();

app.use(cors());
app.use(express.json());
app.use(morgan('dev')); 

app.use('/api/users', userRoutes);
app.use('/api/library', libraryRoutes); // corrected

app.use(notFoundHandler);
app.use(errorHandler);

module.exports = app;
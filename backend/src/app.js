const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
require('dotenv').config();

const app = express();

// Middlewares globales
app.use(cors({ origin: 'http://localhost:5173' }));
app.use(morgan('dev'));
app.use(express.json());

// Rutas
const authRoutes = require('./routers/auth.routes');
const productosRouter = require('./routers/productos.routes');

app.use('/api/auth', authRoutes);
app.use('/api/productos', productosRouter);

// Middleware de errores global
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: 'Error interno del servidor' });
});

module.exports = app;
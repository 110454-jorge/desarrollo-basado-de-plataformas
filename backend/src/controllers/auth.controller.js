const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('../config/db');
require('dotenv').config();

const register = async (req, res) => {
  const { nombre, email, password } = req.body;

  const [rows] = await db.query('SELECT id FROM usuarios WHERE email = ?', [email]);
  if (rows.length) {
    return res.status(409).json({ error: 'Email ya registrado' });
  }

  const hash = await bcrypt.hash(password, 10);
  const [result] = await db.query(
    'INSERT INTO usuarios (nombre, email, password) VALUES (?, ?, ?)',
    [nombre, email, hash]
  );

  const token = jwt.sign(
    { id: result.insertId, email },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN }
  );

  res.status(201).json({ token, usuario: { id: result.insertId, nombre, email } });
};

const login = async (req, res) => {
  const { email, password } = req.body;

  const [rows] = await db.query('SELECT * FROM usuarios WHERE email = ?', [email]);
  const usuario = rows[0];
  if (!usuario) {
    return res.status(401).json({ error: 'Credenciales inválidas' });
  }

  const valid = await bcrypt.compare(password, usuario.password);
  if (!valid) {
    return res.status(401).json({ error: 'Credenciales inválidas' });
  }

  const token = jwt.sign(
    { id: usuario.id, email: usuario.email },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN }
  );

  res.json({ token, usuario: { id: usuario.id, nombre: usuario.nombre, email: usuario.email } });
};

module.exports = { register, login };

const db = require('../config/db');

const getAll = async () => {
  const [rows] = await db.query('SELECT * FROM productos ORDER BY id DESC');
  return rows;
};

const getById = async (id) => {
  const [rows] = await db.query('SELECT * FROM productos WHERE id = ?', [id]);
  return rows[0] || null;
};

const create = async ({ nombre, marca, sabor, nivel_nicotina, tipo, precio, stock, imagen_url, descripcion }) => {
  const [result] = await db.query(
    'INSERT INTO productos (nombre, marca, sabor, nivel_nicotina, tipo, precio, stock, imagen_url, descripcion) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
    [nombre, marca || '', sabor || '', nivel_nicotina || '', tipo || 'desechable', precio, stock || 0, imagen_url || '', descripcion || '']
  );
  return { id: result.insertId, nombre, marca, sabor, nivel_nicotina, tipo, precio, stock: stock || 0, imagen_url, descripcion };
};

const update = async (id, data) => {
  const fields = [];
  const values = [];
  if (data.nombre !== undefined) { fields.push('nombre = ?'); values.push(data.nombre); }
  if (data.marca !== undefined) { fields.push('marca = ?'); values.push(data.marca); }
  if (data.sabor !== undefined) { fields.push('sabor = ?'); values.push(data.sabor); }
  if (data.nivel_nicotina !== undefined) { fields.push('nivel_nicotina = ?'); values.push(data.nivel_nicotina); }
  if (data.tipo !== undefined) { fields.push('tipo = ?'); values.push(data.tipo); }
  if (data.precio !== undefined) { fields.push('precio = ?'); values.push(data.precio); }
  if (data.stock !== undefined) { fields.push('stock = ?'); values.push(data.stock); }
  if (data.imagen_url !== undefined) { fields.push('imagen_url = ?'); values.push(data.imagen_url); }
  if (data.descripcion !== undefined) { fields.push('descripcion = ?'); values.push(data.descripcion); }
  if (fields.length === 0) return null;
  values.push(id);
  await db.query(`UPDATE productos SET ${fields.join(', ')} WHERE id = ?`, values);
  return getById(id);
};

const remove = async (id) => {
  const [result] = await db.query('DELETE FROM productos WHERE id = ?', [id]);
  return result.affectedRows > 0;
};

module.exports = { getAll, getById, create, update, remove };

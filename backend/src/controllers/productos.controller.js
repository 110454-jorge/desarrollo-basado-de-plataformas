const Producto = require('../models/producto.model');

const getAll = async (req, res) => {
  try {
    const data = await Producto.getAll();
    res.json({ ok: true, data });
  } catch (err) {
    res.status(500).json({ ok: false, msg: err.message });
  }
};

const getById = async (req, res) => {
  try {
    const item = await Producto.getById(req.params.id);
    if (!item) return res.status(404).json({ ok: false, msg: 'No encontrado' });
    res.json({ ok: true, data: item });
  } catch (err) {
    res.status(500).json({ ok: false, msg: err.message });
  }
};

const create = async (req, res) => {
  try {
    const nuevo = await Producto.create(req.body);
    res.status(201).json({ ok: true, data: nuevo });
  } catch (err) {
    res.status(500).json({ ok: false, msg: err.message });
  }
};

const update = async (req, res) => {
  try {
    const actualizado = await Producto.update(req.params.id, req.body);
    if (!actualizado) return res.status(404).json({ ok: false, msg: 'No encontrado' });
    res.json({ ok: true, data: actualizado });
  } catch (err) {
    res.status(500).json({ ok: false, msg: err.message });
  }
};

const remove = async (req, res) => {
  try {
    const eliminado = await Producto.remove(req.params.id);
    if (!eliminado) return res.status(404).json({ ok: false, msg: 'No encontrado' });
    res.json({ ok: true, msg: 'Producto eliminado' });
  } catch (err) {
    res.status(500).json({ ok: false, msg: err.message });
  }
};

module.exports = { getAll, getById, create, update, remove };

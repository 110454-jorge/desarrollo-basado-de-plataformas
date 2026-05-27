import { useState, useEffect } from 'react';
import { createProducto, updateProducto } from '../services/productos.service';

const TIPOS = ['desechable', 'recargable', 'pod', 'mod'];

export default function ProductoForm({ producto, onSaved, onCancel }) {
  const [form, setForm] = useState({
    nombre: '', marca: '', sabor: '', nivel_nicotina: '', tipo: 'desechable',
    precio: '', stock: '', imagen_url: '', descripcion: ''
  });

  useEffect(() => {
    if (producto) {
      setForm({
        nombre: producto.nombre || '',
        marca: producto.marca || '',
        sabor: producto.sabor || '',
        nivel_nicotina: producto.nivel_nicotina || '',
        tipo: producto.tipo || 'desechable',
        precio: producto.precio || '',
        stock: producto.stock ?? '',
        imagen_url: producto.imagen_url || '',
        descripcion: producto.descripcion || ''
      });
    }
  }, [producto]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (producto) {
        await updateProducto(producto.id, form);
      } else {
        await createProducto(form);
      }
      setForm({ nombre: '', marca: '', sabor: '', nivel_nicotina: '', tipo: 'desechable', precio: '', stock: '', imagen_url: '', descripcion: '' });
      onSaved();
    } catch (err) {
      alert('Error: ' + (err.response?.data?.error || err.message));
    }
  };

  return (
    <form onSubmit={handleSubmit} className="producto-form">
      <h3>{producto ? 'Editar Producto' : 'Nuevo Producto'}</h3>
      <div className="form-grid">
        <input name="nombre" value={form.nombre} onChange={handleChange} placeholder="Nombre" required />
        <input name="marca" value={form.marca} onChange={handleChange} placeholder="Marca" />
        <input name="sabor" value={form.sabor} onChange={handleChange} placeholder="Sabor" />
        <input name="nivel_nicotina" value={form.nivel_nicotina} onChange={handleChange} placeholder="Nivel Nicotina (ej: 3mg, 6mg)" />
        <select name="tipo" value={form.tipo} onChange={handleChange}>
          {TIPOS.map(t => <option key={t} value={t}>{t.charAt(0).toUpperCase() + t.slice(1)}</option>)}
        </select>
        <input name="precio" value={form.precio} onChange={handleChange} placeholder="Precio" type="number" required />
        <input name="stock" value={form.stock} onChange={handleChange} placeholder="Stock" type="number" />
        <input name="imagen_url" value={form.imagen_url} onChange={handleChange} placeholder="URL de imagen" />
        <textarea name="descripcion" value={form.descripcion} onChange={handleChange} placeholder="Descripción" rows="3" className="form-fullwidth" />
      </div>
      <div className="form-actions">
        <button type="submit">{producto ? 'Actualizar' : 'Crear'}</button>
        {producto && <button type="button" onClick={onCancel}>Cancelar</button>}
      </div>
    </form>
  );
}

import { useState, useEffect, useCallback } from 'react';
import { getProductos, deleteProducto } from '../services/productos.service';
import ProductoForm from '../components/ProductoForm';
import ProductoList from '../components/ProductoList';

export default function ProductosPage() {
  const [productos, setProductos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editando, setEditando] = useState(null);
  const token = localStorage.getItem('token');

  const loadProductos = useCallback(async () => {
    try {
      const res = await getProductos();
      setProductos(res.data || []);
    } catch (err) {
      alert('Error al cargar: ' + (err.response?.data?.error || err.message));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { loadProductos(); }, [loadProductos]);

  const handleDelete = async (id) => {
    if (!confirm('Eliminar producto?')) return;
    try {
      await deleteProducto(id);
      loadProductos();
    } catch (err) {
      alert('Error: ' + (err.response?.data?.error || err.message));
    }
  };

  const handleSaved = () => {
    setEditando(null);
    loadProductos();
  };

  return (
    <div className="productos-page">
      <h1>Productos</h1>
      {(token && (!editando || editando === null)) && (
        <ProductoForm onSaved={handleSaved} />
      )}
      {editando && (
        <ProductoForm producto={editando} onSaved={handleSaved} onCancel={() => setEditando(null)} />
      )}
      <ProductoList
        productos={productos}
        loading={loading}
        onEdit={setEditando}
        onDelete={handleDelete}
      />
    </div>
  );
}

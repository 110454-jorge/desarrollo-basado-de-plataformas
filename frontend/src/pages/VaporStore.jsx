import { useState, useEffect, useCallback } from 'react';
import { getProductos } from '../services/productos.service';
import ProductCard from '../components/ProductCard';

export default function VaporStore({ onAddToCart }) {
  const [productos, setProductos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filtro, setFiltro] = useState('todos');
  const [busqueda, setBusqueda] = useState('');

  const tipos = ['todos', 'desechable', 'recargable', 'pod', 'mod'];

  const loadProductos = useCallback(async () => {
    try {
      const res = await getProductos();
      setProductos(res.data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { loadProductos(); }, [loadProductos]);

  const filtrados = productos.filter(p => {
    if (filtro !== 'todos' && p.tipo !== filtro) return false;
    if (busqueda) {
      const q = busqueda.toLowerCase();
      return (
        p.nombre.toLowerCase().includes(q) ||
        (p.marca || '').toLowerCase().includes(q) ||
        (p.sabor || '').toLowerCase().includes(q)
      );
    }
    return true;
  });

  return (
    <div className="vapor-store">
      <div className="store-hero">
        <div className="store-hero-content">
          <h1>💨 VaporStore</h1>
          <p>Los mejores vaporizadores, pods y dispositivos electrónicos</p>
        </div>
      </div>

      <div className="store-controls">
        <input
          type="text"
          className="store-search"
          placeholder="Buscar por nombre, marca o sabor..."
          value={busqueda}
          onChange={e => setBusqueda(e.target.value)}
        />
        <div className="store-filtros">
          {tipos.map(t => (
            <button
              key={t}
              className={`filtro-btn ${filtro === t ? 'active' : ''}`}
              onClick={() => setFiltro(t)}
            >
              {t === 'todos' ? 'Todos' : t.charAt(0).toUpperCase() + t.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div className="store-grid">
        {loading && <p className="loading">Cargando productos...</p>}
        {!loading && filtrados.length === 0 && (
          <p className="empty">No se encontraron productos</p>
        )}
        {filtrados.map(p => (
          <ProductCard key={p.id} producto={p} onAddToCart={onAddToCart} />
        ))}
      </div>
    </div>
  );
}

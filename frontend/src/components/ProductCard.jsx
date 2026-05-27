export default function ProductCard({ producto, onAddToCart }) {
  const tipoColors = {
    desechable: '#ef4444',
    recargable: '#10b981',
    pod: '#8b5cf6',
    mod: '#f59e0b'
  };

  return (
    <div className="product-card">
      <div className="product-card-img">
        {producto.imagen_url ? (
          <img src={producto.imagen_url} alt={producto.nombre} loading="lazy" />
        ) : (
          <div className="product-card-placeholder">
            <span className="placeholder-icon">💨</span>
          </div>
        )}
        <span className="product-card-tipo" style={{ background: tipoColors[producto.tipo] || '#64748b' }}>
          {producto.tipo}
        </span>
      </div>
      <div className="product-card-body">
        <h3 className="product-card-nombre">{producto.nombre}</h3>
        {producto.marca && <p className="product-card-marca">{producto.marca}</p>}
        <div className="product-card-info">
          {producto.sabor && (
            <span className="product-card-tag">
              <span className="tag-icon">🍬</span> {producto.sabor}
            </span>
          )}
          {producto.nivel_nicotina && (
            <span className="product-card-tag">
              <span className="tag-icon">⚡</span> {producto.nivel_nicotina}
            </span>
          )}
        </div>
        <p className="product-card-desc">{producto.descripcion || ''}</p>
        <div className="product-card-footer">
          <span className="product-card-precio">${Number(producto.precio).toLocaleString()}</span>
          <button className="btn-add-cart" onClick={() => onAddToCart(producto)}>
            🛒 Agregar
          </button>
        </div>
      </div>
    </div>
  );
}

export default function ProductoList({ productos, onEdit, onDelete, loading }) {
  if (loading) return <p className="loading">Cargando...</p>;

  if (!productos.length) return <p className="empty">No hay productos</p>;

  return (
    <div className="table-wrapper">
      <table className="producto-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Nombre</th>
            <th>Marca</th>
            <th>Sabor</th>
            <th>Nicotina</th>
            <th>Tipo</th>
            <th>Precio</th>
            <th>Stock</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {productos.map((p) => (
            <tr key={p.id}>
              <td>{p.id}</td>
              <td>{p.nombre}</td>
              <td>{p.marca || '-'}</td>
              <td>{p.sabor || '-'}</td>
              <td>{p.nivel_nicotina || '-'}</td>
              <td><span className={`tipo-badge tipo-${p.tipo}`}>{p.tipo}</span></td>
              <td>${Number(p.precio).toLocaleString()}</td>
              <td>{p.stock ?? 0}</td>
              <td>
                <button className="btn-edit" onClick={() => onEdit(p)}>Editar</button>
                <button className="btn-delete" onClick={() => onDelete(p.id)}>Eliminar</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

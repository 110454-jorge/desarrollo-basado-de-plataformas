export default function CartWidget({ itemCount, onClick }) {
  return (
    <button className="cart-widget" onClick={onClick} title="Carrito de compras">
      <span className="cart-icon">🛒</span>
      {itemCount > 0 && <span className="cart-badge">{itemCount}</span>}
    </button>
  );
}

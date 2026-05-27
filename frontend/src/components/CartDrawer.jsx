import { useState } from 'react';

export default function CartDrawer({ cart, onClose, onUpdateQty, onRemove }) {
  const [checkoutMsg, setCheckoutMsg] = useState(null);

  const total = cart.reduce((sum, item) => sum + item.precio * item.cantidad, 0);

  const handleCheckout = () => {
    const items = cart.map(i => `${i.nombre} x${i.cantidad}`).join('\n');
    const msg = `🛒 *Nuevo Pedido VaporStore*%0A%0A${cart.map(i => `• ${i.nombre} x${i.cantidad} = $${(i.precio * i.cantidad).toLocaleString()}`).join('%0A')}%0A%0A*Total: $${total.toLocaleString()}*`;
    window.open(`https://wa.me/?text=${msg}`, '_blank');
    setCheckoutMsg('¡Pedido enviado a WhatsApp!');
    setTimeout(() => setCheckoutMsg(null), 3000);
  };

  return (
    <div className="cart-overlay" onClick={onClose}>
      <div className="cart-drawer" onClick={e => e.stopPropagation()}>
        <div className="cart-drawer-header">
          <h2>🛒 Carrito</h2>
          <button className="cart-close" onClick={onClose}>✕</button>
        </div>

        {cart.length === 0 ? (
          <div className="cart-empty">
            <span className="cart-empty-icon">🛒</span>
            <p>Tu carrito está vacío</p>
          </div>
        ) : (
          <>
            <div className="cart-items">
              {cart.map((item, idx) => (
                <div key={item.id} className="cart-item">
                  <div className="cart-item-info">
                    <h4>{item.nombre}</h4>
                    <p className="cart-item-precio">${Number(item.precio).toLocaleString()} c/u</p>
                  </div>
                  <div className="cart-item-actions">
                    <button onClick={() => onUpdateQty(item.id, item.cantidad - 1)} disabled={item.cantidad <= 1}>−</button>
                    <span>{item.cantidad}</span>
                    <button onClick={() => onUpdateQty(item.id, item.cantidad + 1)}>+</button>
                    <button className="cart-item-remove" onClick={() => onRemove(item.id)}>🗑️</button>
                  </div>
                  <p className="cart-item-subtotal">${Number(item.precio * item.cantidad).toLocaleString()}</p>
                </div>
              ))}
            </div>

            <div className="cart-footer">
              <div className="cart-total">
                <span>Total</span>
                <span className="cart-total-price">${total.toLocaleString()}</span>
              </div>
              <button className="btn-checkout" onClick={handleCheckout}>
                📱 Pedir por WhatsApp
              </button>
              {checkoutMsg && <p className="checkout-msg">{checkoutMsg}</p>}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

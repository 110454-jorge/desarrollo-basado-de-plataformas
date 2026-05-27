import { useState, useEffect } from 'react';
import { Routes, Route, NavLink, useNavigate } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import ProductosPage from './pages/ProductosPage';
import VaporStore from './pages/VaporStore';
import CartWidget from './components/CartWidget';
import CartDrawer from './components/CartDrawer';
import './App.css';

const CART_KEY = 'vaporstore_cart';

function Layout({ usuario, setUsuario, cart, cartCount, cartOpen, setCartOpen, handleAddToCart, handleUpdateQty, handleRemoveFromCart }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('usuario');
    setUsuario(null);
    navigate('/tienda');
  };

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-left">
          <h2 className="brand" onClick={() => navigate('/tienda')}>💨 VaporStore</h2>
          <nav className="header-nav">
            <NavLink to="/tienda" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              Tienda
            </NavLink>
            {usuario && (
              <NavLink to="/admin" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                Admin
              </NavLink>
            )}
          </nav>
        </div>
        <div className="header-right">
          <CartWidget itemCount={cartCount} onClick={() => setCartOpen(true)} />
          {usuario ? (
            <div className="header-user">
              <span>{usuario.nombre || usuario.email}</span>
              <button onClick={handleLogout}>Salir</button>
            </div>
          ) : (
            <button onClick={() => navigate('/login')}>Iniciar Sesión</button>
          )}
        </div>
      </header>

      <main>
        <Routes>
          <Route path="/" element={<VaporStore onAddToCart={handleAddToCart} />} />
          <Route path="/tienda" element={<VaporStore onAddToCart={handleAddToCart} />} />
          <Route path="/login" element={
            usuario ? null : <LoginPage onAuth={(u) => { setUsuario(u); navigate('/admin'); }} />
          } />
          <Route path="/admin" element={
            usuario ? <ProductosPage /> : <LoginPage onAuth={(u) => { setUsuario(u); navigate('/admin'); }} />
          } />
        </Routes>
      </main>

      {cartOpen && (
        <CartDrawer
          cart={cart}
          onClose={() => setCartOpen(false)}
          onUpdateQty={handleUpdateQty}
          onRemove={handleRemoveFromCart}
        />
      )}
    </div>
  );
}

function App() {
  const [usuario, setUsuario] = useState(() => {
    const stored = localStorage.getItem('usuario');
    return stored ? JSON.parse(stored) : null;
  });

  const [cart, setCart] = useState(() => {
    const stored = localStorage.getItem(CART_KEY);
    return stored ? JSON.parse(stored) : [];
  });
  const [cartOpen, setCartOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
  }, [cart]);

  const cartCount = cart.reduce((sum, item) => sum + item.cantidad, 0);

  const handleAddToCart = (producto) => {
    setCart(prev => {
      const existente = prev.find(item => item.id === producto.id);
      if (existente) {
        return prev.map(item =>
          item.id === producto.id ? { ...item, cantidad: item.cantidad + 1 } : item
        );
      }
      return [...prev, { ...producto, cantidad: 1 }];
    });
  };

  const handleUpdateQty = (id, qty) => {
    if (qty < 1) return;
    setCart(prev => prev.map(item =>
      item.id === id ? { ...item, cantidad: qty } : item
    ));
  };

  const handleRemoveFromCart = (id) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  return (
    <Layout
      usuario={usuario}
      setUsuario={setUsuario}
      cart={cart}
      cartCount={cartCount}
      cartOpen={cartOpen}
      setCartOpen={setCartOpen}
      handleAddToCart={handleAddToCart}
      handleUpdateQty={handleUpdateQty}
      handleRemoveFromCart={handleRemoveFromCart}
    />
  );
}

export default App;

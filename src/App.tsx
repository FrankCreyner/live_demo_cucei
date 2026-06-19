import { NavLink, Route, Routes } from 'react-router-dom';
import HomePage from '../components/HomePage';
import ProductCatalog from '../components/ProductCatalog';
import ShoppingCart from '../components/ShoppingCart';
import UserProfile from '../components/UserProfile';
import CheckoutPage from '../components/CheckoutPage';

const navigationItems = [
  { to: '/', label: 'Home' },
  { to: '/catalog', label: 'Catalog' },
  { to: '/cart', label: 'Cart' },
  { to: '/profile', label: 'Profile' },
  { to: '/checkout', label: 'Checkout' }
];

function App() {
  return (
    <div className="app-shell">
      <header className="topbar">
        <div>
          <p className="eyebrow">TechStore Demo</p>
          <h1>Modern gadgets for work, gaming, and smart living</h1>
        </div>

        <nav aria-label="Primary navigation">
          <ul className="nav-list">
            {navigationItems.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <main className="page-content">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/catalog" element={<ProductCatalog />} />
          <Route path="/cart" element={<ShoppingCart />} />
          <Route path="/profile" element={<UserProfile />} />
          <Route path="/checkout" element={<CheckoutPage />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;

// Made with Bob

import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, User } from 'lucide-react';
import { menuApi } from '../lib/api.js';
import burgerHot from '../../imports/Layer_0_copy_2_1.png';
import burgerBbq from '../../imports/image_20.png';
import burgerClassic from '../../imports/nurger_2.png';
import burgerSunrise from '../../imports/Rectangle_2.png';

const AMBER = '#FBBF24';
const CART_KEY = 'yum_burger_cart';
const IMAGE_MAP = {
  1: burgerHot,
  2: burgerBbq,
  3: burgerClassic,
  4: burgerSunrise,
};

export function Menu() {
  const navigate = useNavigate();
  const [menuItems, setMenuItems] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const [cart, setCart] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(CART_KEY) || '[]');
    } catch {
      return [];
    }
  });
  const [selectedSizes, setSelectedSizes] = useState(
    Object.fromEntries(menuItems.map(b => [b.id, 'M']))
  );

  const selectSize = (id, size) =>
    setSelectedSizes(prev => ({ ...prev, [id]: size }));

  const saveCart = (nextCart) => {
    setCart(nextCart);
    localStorage.setItem(CART_KEY, JSON.stringify(nextCart));
  };

  const handleAddToCart = (item) => {
    const size = selectedSizes[item.id] || 'M';
    const existing = cart.find((c) => c.id === item.id && c.size === size);
    const nextCart = existing
      ? cart.map((c) =>
          c.id === item.id && c.size === size
            ? { ...c, quantity: c.quantity + 1 }
            : c
        )
      : [...cart, { ...item, size, quantity: 1 }];

    saveCart(nextCart);
  };

  const handleGoToCart = () => {
    navigate('/payment', { state: { cart } });
  };

  useEffect(() => {
    let ignore = false;
    setLoading(true);
    menuApi.list()
      .then((data) => {
        if (ignore) return;
        const items = (data?.items || []).map((item) => ({
          ...item,
          image: IMAGE_MAP[item.id] || item.image,
        }));
        setMenuItems(items);
        setSelectedSizes(Object.fromEntries(items.map((item) => [item.id, 'M'])));
      })
      .catch((err) => {
        if (ignore) return;
        setError(err.message || 'Failed to load menu');
      })
      .finally(() => {
        if (ignore) return;
        setLoading(false);
      });

    return () => { ignore = true; };
  }, []);

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: AMBER }}>
      {/* Header */}
      <header className="flex items-center justify-between px-10 py-5">
        <Link
          to="/"
          className="px-5 py-2 rounded-xl bg-white shadow"
        >
          <span style={{ fontFamily: 'Pacifico, cursive', fontSize: '1.2rem' }} className="text-gray-900">
            YumBurger
          </span>
        </Link>
        <nav className="flex items-center gap-8">
          <Link to="/"        className="text-gray-800 hover:text-gray-900 transition">Home</Link>
          <Link to="/signin"  className="text-gray-800 hover:text-gray-900 transition">Account</Link>
          <Link to="/menu"    className="text-gray-900 transition" style={{ fontWeight: 700 }}>Menu</Link>
          <Link to="/payment" className="text-gray-800 hover:text-gray-900 transition">payment</Link>
        </nav>
        <div className="flex items-center gap-4">
          <button
            onClick={handleGoToCart}
            className="text-gray-900 hover:opacity-70 transition relative"
          >
            <ShoppingCart size={22} />
            {cart.length > 0 && (
              <span className="absolute -top-2 -right-2 text-[10px] font-semibold bg-white text-gray-900 rounded-full px-1.5">
                {cart.reduce((sum, item) => sum + item.quantity, 0)}
              </span>
            )}
          </button>
          <button
            onClick={() => navigate('/signin')}
            className="text-gray-900 hover:opacity-70 transition"
          >
            <User size={22} />
          </button>
        </div>
      </header>

      {/* Tagline */}
      <div className="px-10 pb-6">
        <p className="text-gray-900 text-sm opacity-80">Four burgers, endless flavor in every bite.</p>
      </div>

      {/* 2×2 Grid */}
      <div className="flex-1 grid grid-cols-2 gap-5 px-10 pb-12">
        {loading && (
          <div className="col-span-2 text-gray-800">Loading menu...</div>
        )}
        {error && !loading && (
          <div className="col-span-2 text-red-600">{error}</div>
        )}
        {!loading && !error && menuItems.map(item => (
          <div
            key={item.id}
            className="bg-white rounded-2xl overflow-hidden shadow-md flex flex-col hover:shadow-lg transition"
          >
            {/* Card body */}
            <div className="flex gap-0 flex-1">
              {/* Image area */}
              <div
                className="w-44 flex-shrink-0 flex items-center justify-center p-4"
                style={{ backgroundColor: '#FEF3C7' }}
              >
                <img src={item.image} alt={item.name} className="w-full h-32 object-contain" />
              </div>

              {/* Info */}
              <div className="flex-1 px-5 py-4 flex flex-col justify-between">
                <div>
                  <h3
                    className="mb-1"
                    style={{ color: '#B45309', fontSize: '1.1rem', fontWeight: 700 }}
                  >
                    {item.name}
                  </h3>
                  <p className="text-gray-900 text-base">{item.price}dt</p>
                </div>
              </div>
            </div>

            {/* Size selector + order */}
            <div className="px-5 py-3 border-t border-gray-100 flex items-center justify-between gap-3">
              <div className="flex gap-2">
                {['S', 'M', 'L'].map(size => (
                  <button
                    key={size}
                    onClick={() => selectSize(item.id, size)}
                    className="w-9 h-9 rounded-full text-sm font-semibold transition"
                    style={
                      selectedSizes[item.id] === size
                        ? { backgroundColor: AMBER, color: '#1f2937', border: `2px solid ${AMBER}` }
                        : { backgroundColor: 'white', color: '#6b7280', border: '2px solid #d1d5db' }
                    }
                  >
                    {size}
                  </button>
                ))}
              </div>
              <button
                onClick={() => handleAddToCart(item)}
                className="px-5 py-2 rounded-full text-sm font-semibold text-gray-900 hover:opacity-90 transition shadow"
                style={{ backgroundColor: AMBER }}
              >
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

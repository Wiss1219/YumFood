import { useState } from 'react';
import { Minus, Plus, CheckCircle } from 'lucide-react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import burgerHot from '../../imports/Layer_0_copy_2_1.png';
import burgerBbq from '../../imports/image_20.png';

const AMBER = '#FBBF24';
const CART_KEY = 'yum_burger_cart';
const IMAGE_MAP = {
  1: burgerHot,
  2: burgerBbq,
};

const DEFAULT_ITEMS = [
  { id: 1, name: 'Hot chicken burger', price: 35, quantity: 1, image: burgerHot },
  { id: 2, name: 'BBQ bef blast',      price: 25, quantity: 1, image: burgerBbq },
];

export function Payment() {
  const navigate  = useNavigate();
  const location  = useLocation();
  const incoming  = location.state?.burger;
  const incomingCart = location.state?.cart;

  const loadCart = () => {
    if (Array.isArray(incomingCart) && incomingCart.length > 0) return incomingCart;
    try {
      const stored = JSON.parse(localStorage.getItem(CART_KEY) || '[]');
      return stored;
    } catch {
      return [];
    }
  };

  const [items, setItems] = useState(() => {
    const cartItems = loadCart();
    if (cartItems.length > 0) return cartItems;
    if (incoming) {
      return [{
        id: incoming.id,
        name: incoming.name,
        price: incoming.price,
        quantity: location.state?.quantity ?? 1,
        image: IMAGE_MAP[incoming.id] || incoming.image,
        size: location.state?.size || 'M',
      }];
    }
    return DEFAULT_ITEMS;
  });

  const [cardName,   setCardName]   = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [expDate,    setExpDate]    = useState('');
  const [cvv,        setCvv]        = useState('');
  const [errors,     setErrors]     = useState({});
  const [success,    setSuccess]    = useState(false);

  const total = items.reduce((s, i) => s + i.price * i.quantity, 0);

  const updateQty = (id, delta) =>
    setItems(prev => prev.map(i => i.id === id ? { ...i, quantity: Math.max(1, i.quantity + delta) } : i));

  const fmtCard = (v) =>
    v.replace(/\D/g, '').slice(0, 16).replace(/(.{4})/g, '$1 ').trim();

  const fmtExp = (v) => {
    const d = v.replace(/\D/g, '').slice(0, 4);
    return d.length >= 3 ? `${d.slice(0, 2)}/${d.slice(2)}` : d;
  };

  const validate = () => {
    const e = {};
    if (!cardName.trim())                         e.cardName   = 'Required';
    if (cardNumber.replace(/\s/g, '').length !== 16) e.cardNumber = '16 digits required';
    if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(expDate))  e.expDate    = 'MM/YY';
    if (!/^\d{3,4}$/.test(cvv))                  e.cvv        = '3-4 digits';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handlePay = (e) => {
    e.preventDefault();
    if (validate()) setSuccess(true);
  };

  /* ── Success screen ────────────────────────────────────── */
  if (success) {
    return (
      <div className="min-h-screen flex items-center justify-center p-12" style={{ backgroundColor: AMBER }}>
        <div className="bg-white rounded-3xl p-12 shadow-2xl text-center max-w-md w-full">
          <CheckCircle size={64} className="text-green-500 mx-auto mb-4" />
          <h2 className="text-3xl mb-2 text-gray-900">Payment Successful!</h2>
          <p className="text-gray-500 mb-2">Thank you for your order.</p>
          <p className="text-2xl mb-8 text-gray-900" style={{ fontWeight: 700 }}>
            Total paid: {total}dt
          </p>
          <button
            onClick={() => navigate('/')}
            className="px-10 py-3 rounded-xl text-gray-900 hover:opacity-90 transition shadow"
            style={{ backgroundColor: AMBER }}
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col p-10" style={{ backgroundColor: AMBER }}>
      {/* Back link */}
      <div className="mb-6">
        <Link to="/" className="text-gray-900 text-sm hover:underline transition">← Back to Home</Link>
      </div>

      <div className="flex-1 flex gap-8 max-w-5xl mx-auto w-full">
        {/* ── Payment form card ──────────────────────────── */}
        <div className="bg-white rounded-3xl p-8 shadow-2xl flex-1 flex flex-col gap-6">
          {/* Header */}
          <div className="flex items-center justify-between">
            <h2 className="text-gray-900" style={{ fontSize: '1.5rem', fontWeight: 600 }}>Confirm Payment</h2>
            <div className="flex items-center gap-2">
              {/* Visa */}
              <img src="https://upload.wikimedia.org/wikipedia/commons/0/04/Visa.svg"           alt="Visa"       className="h-7" />
              {/* Mastercard */}
              <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" alt="Mastercard" className="h-7" />
              {/* Amex */}
              <img src="https://upload.wikimedia.org/wikipedia/commons/3/30/American_Express_logo.svg" alt="Amex"  className="h-7" />
              {/* PayPal */}
              <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg"          alt="PayPal"    className="h-6" />
            </div>
          </div>

          <form className="flex flex-col gap-5" onSubmit={handlePay} noValidate>
            {/* NAME ON CARD – floating label */}
            <div className="relative border-2 border-blue-400 rounded-xl">
              <label className="absolute -top-2.5 left-3 bg-white px-1 text-xs text-blue-500 uppercase tracking-wide">
                Name on Card
              </label>
              <input
                type="text"
                value={cardName}
                onChange={e => { setCardName(e.target.value); setErrors(p => ({ ...p, cardName: '' })); }}
                className="w-full px-4 pt-5 pb-3 bg-transparent outline-none text-gray-800"
              />
              {errors.cardName && <p className="text-red-500 text-xs px-4 pb-2">{errors.cardName}</p>}
            </div>

            {/* CARD NUMBER */}
            <div className="relative border-2 rounded-xl" style={{ borderColor: errors.cardNumber ? '#ef4444' : '#d1d5db' }}>
              <label className="absolute -top-2.5 left-3 bg-white px-1 text-xs text-gray-500 uppercase tracking-wide">
                Card Number
              </label>
              <input
                type="text"
                value={cardNumber}
                onChange={e => { setCardNumber(fmtCard(e.target.value)); setErrors(p => ({ ...p, cardNumber: '' })); }}
                placeholder="1234 5678 9012 3456"
                maxLength={19}
                className="w-full px-4 pt-5 pb-3 bg-transparent outline-none text-gray-800 placeholder-gray-300"
              />
              {errors.cardNumber && <p className="text-red-500 text-xs px-4 pb-2">{errors.cardNumber}</p>}
            </div>

            {/* EXP + CVV */}
            <div className="grid grid-cols-2 gap-4">
              <div className="relative border-2 rounded-xl" style={{ borderColor: errors.expDate ? '#ef4444' : '#d1d5db' }}>
                <label className="absolute -top-2.5 left-3 bg-white px-1 text-xs text-gray-500 uppercase tracking-wide">
                  Exp Date
                </label>
                <input
                  type="text"
                  value={expDate}
                  onChange={e => { setExpDate(fmtExp(e.target.value)); setErrors(p => ({ ...p, expDate: '' })); }}
                  placeholder="MM / YY"
                  maxLength={5}
                  className="w-full px-4 pt-5 pb-3 bg-transparent outline-none text-gray-800 placeholder-gray-300"
                />
                {errors.expDate && <p className="text-red-500 text-xs px-4 pb-2">{errors.expDate}</p>}
              </div>
              <div className="relative border-2 rounded-xl" style={{ borderColor: errors.cvv ? '#ef4444' : '#d1d5db' }}>
                <label className="absolute -top-2.5 left-3 bg-white px-1 text-xs text-gray-500 uppercase tracking-wide">
                  CVV
                </label>
                <input
                  type="password"
                  value={cvv}
                  onChange={e => { setCvv(e.target.value.replace(/\D/g, '').slice(0, 4)); setErrors(p => ({ ...p, cvv: '' })); }}
                  placeholder="•••"
                  maxLength={4}
                  className="w-full px-4 pt-5 pb-3 bg-transparent outline-none text-gray-800 placeholder-gray-300"
                />
                {errors.cvv && <p className="text-red-500 text-xs px-4 pb-2">{errors.cvv}</p>}
              </div>
            </div>

            {/* PAY NOW */}
            <button
              type="submit"
              className="w-full py-4 rounded-xl text-gray-900 hover:opacity-90 transition shadow-lg mt-2"
              style={{ backgroundColor: AMBER, fontSize: '1.1rem', fontWeight: 700, letterSpacing: '0.05em' }}
            >
              PAY NOW
            </button>
          </form>
        </div>

        {/* ── Order Summary ───────────────────────────────── */}
        <div className="bg-white rounded-3xl p-8 shadow-2xl w-[45%] flex flex-col gap-6">
          {/* Header */}
          <div className="flex items-center justify-between">
            <h2 className="text-gray-900" style={{ fontSize: '1.4rem', fontWeight: 600 }}>Your Order Summary</h2>
            <span
              className="px-5 py-1.5 rounded-full text-gray-900 text-sm"
              style={{ backgroundColor: AMBER }}
            >
              {items.reduce((s, i) => s + i.quantity, 0)} Items
            </span>
          </div>

          {/* Items */}
          <div className="flex flex-col gap-5">
            {items.map(item => (
              <div key={item.id} className="flex items-center gap-4 pb-5 border-b border-gray-100">
                <img src={item.image} alt={item.name} className="w-20 h-20 object-contain" />
                <div className="flex-1">
                  <p className="text-gray-900 mb-2">{item.name}</p>
                  <p className="text-gray-500 text-sm mb-2">Size: {item.size || 'M'}</p>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => updateQty(item.id, -1)}
                      className="w-7 h-7 rounded-full border-2 border-gray-300 flex items-center justify-center hover:border-gray-500 transition text-gray-600"
                    >
                      <Minus size={14} />
                    </button>
                    <span className="w-5 text-center text-gray-900">{item.quantity}</span>
                    <button
                      type="button"
                      onClick={() => updateQty(item.id, 1)}
                      className="w-7 h-7 rounded-full border-2 border-green-500 flex items-center justify-center hover:bg-green-500 hover:text-white transition text-green-600"
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                </div>
                <span className="text-gray-900" style={{ fontWeight: 600 }}>{item.price * item.quantity}dt</span>
              </div>
            ))}
          </div>

          {/* Total */}
          <div className="flex items-center justify-between pt-2">
            <span className="text-gray-900 text-xl">Total</span>
            <span className="text-gray-900" style={{ fontSize: '1.5rem', fontWeight: 700 }}>
              : {total}dt
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { authApi } from '../lib/api.js';
import burgerHero from '../../imports/delicious-burger-with-many-ingredients-isolated-white-background-tasty-cheeseburger-splash-sauce-removebg-preview_3.png';

const AMBER = '#FBBF24';

export function SignUp() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: '', email: '', password: '', confirmPassword: '', agreeTerms: false,
  });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.name.trim())                                     e.name            = 'Name is required';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))       e.email           = 'Enter a valid email';
    if (form.password.length < 6)                              e.password        = 'Min 6 characters';
    if (form.password !== form.confirmPassword)                e.confirmPassword = 'Passwords do not match';
    if (!form.agreeTerms)                                      e.agreeTerms      = 'You must agree to terms';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleChange = (ev) => {
    const { name, value, type, checked } = ev.target;
    setForm(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
    setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = async (ev) => {
    ev.preventDefault();
    setServerError('');
    if (!validate()) return;

    setSubmitting(true);
    try {
      await authApi.register({
        name: form.name.trim(),
        email: form.email.trim(),
        password: form.password,
      });
      navigate('/');
    } catch (err) {
      setServerError(err.message || 'Unable to sign up');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen grid grid-cols-2">
      {/* Left – amber + burger */}
      <div className="flex items-center justify-center p-12" style={{ backgroundColor: AMBER }}>
        <img
          src={burgerHero}
          alt="Burger"
          className="w-4/5 h-auto object-contain drop-shadow-2xl"
        />
      </div>

      {/* Right – beige form */}
      <div className="flex items-center justify-center p-12" style={{ backgroundColor: '#EDE8DC' }}>
        <div className="w-full max-w-sm flex flex-col gap-5">
          <h2 className="text-center text-gray-900 mb-1" style={{ fontSize: '1.9rem', fontWeight: 400 }}>
            Create account
          </h2>

          <form className="flex flex-col gap-4" onSubmit={handleSubmit} noValidate>
            {/* Name */}
            <div>
              <input
                type="text"
                name="name"
                placeholder="Name"
                value={form.name}
                onChange={handleChange}
                className="w-full px-5 py-3.5 rounded-xl outline-none placeholder-gray-400 text-gray-800"
                style={{ backgroundColor: '#E2DDD4', border: errors.name ? '2px solid #ef4444' : '2px solid transparent' }}
              />
              {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
            </div>

            {/* Email */}
            <div>
              <input
                type="email"
                name="email"
                placeholder="E-mail"
                value={form.email}
                onChange={handleChange}
                className="w-full px-5 py-3.5 rounded-xl outline-none placeholder-gray-400 text-gray-800"
                style={{ backgroundColor: '#E2DDD4', border: errors.email ? '2px solid #ef4444' : '2px solid transparent' }}
              />
              {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
            </div>

            {/* Password */}
            <div>
              <input
                type="password"
                name="password"
                placeholder="Password"
                value={form.password}
                onChange={handleChange}
                className="w-full px-5 py-3.5 rounded-xl outline-none placeholder-gray-400 text-gray-800"
                style={{ backgroundColor: '#E2DDD4', border: errors.password ? '2px solid #ef4444' : '2px solid transparent' }}
              />
              {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password}</p>}
            </div>

            {/* Confirm Password */}
            <div>
              <input
                type="password"
                name="confirmPassword"
                placeholder="Confirm password"
                value={form.confirmPassword}
                onChange={handleChange}
                className="w-full px-5 py-3.5 rounded-xl outline-none placeholder-gray-400 text-gray-800"
                style={{ backgroundColor: '#E2DDD4', border: errors.confirmPassword ? '2px solid #ef4444' : '2px solid transparent' }}
              />
              {errors.confirmPassword && <p className="text-red-500 text-xs mt-1">{errors.confirmPassword}</p>}
            </div>

            {/* Terms checkbox */}
            <div>
              <label
                className="flex items-center gap-3 px-4 py-3 rounded-xl cursor-pointer"
                style={{ backgroundColor: '#E2DDD4' }}
              >
                <input
                  type="checkbox"
                  name="agreeTerms"
                  checked={form.agreeTerms}
                  onChange={handleChange}
                  className="w-4 h-4 rounded accent-amber-400 cursor-pointer"
                />
                <span className="text-sm text-gray-700">I agree terms &amp; conditions</span>
              </label>
              {errors.agreeTerms && <p className="text-red-500 text-xs mt-1">{errors.agreeTerms}</p>}
            </div>

            {/* Sign up button */}
            <button
              type="submit"
              className="w-full py-4 rounded-xl text-gray-900 hover:opacity-90 transition shadow"
              style={{ backgroundColor: AMBER, fontSize: '1.1rem' }}
              disabled={submitting}
            >
              {submitting ? 'Creating...' : 'Sign up'}
            </button>
          </form>

          {serverError && (
            <p className="text-center text-red-600 text-sm">{serverError}</p>
          )}

          {/* Sign in link */}
          <p className="text-center text-gray-700 text-sm">
            Already have an account?{' '}
            <Link to="/signin" className="hover:underline" style={{ color: '#F97316' }}>
              Sign in
            </Link>{' '}
            Here
          </p>

          {/* Back */}
          <p className="text-center">
            <Link to="/" className="text-gray-500 text-sm hover:underline">← Back to Home</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

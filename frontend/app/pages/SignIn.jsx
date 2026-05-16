import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { authApi } from '../lib/api.js';
import burgerHero from '../../imports/delicious-burger-with-many-ingredients-isolated-white-background-tasty-cheeseburger-splash-sauce-removebg-preview_3.png';

const AMBER = '#FBBF24';

export function SignIn() {
  const navigate = useNavigate();
  const [email, setEmail]       = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors]     = useState({});
  const [serverError, setServerError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const validate = () => {
    const e = {};
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = 'Enter a valid email';
    if (password.length < 6) e.password = 'Password must be at least 6 characters';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (ev) => {
    ev.preventDefault();
    setServerError('');
    if (!validate()) return;

    setSubmitting(true);
    try {
      await authApi.login({ email, password });
      navigate('/');
    } catch (err) {
      setServerError(err.message || 'Unable to sign in');
    } finally {
      setSubmitting(false);
    }
  };

  const handleSocial = (provider) => {
    console.log(`Sign in with ${provider}`);
    navigate('/');
  };

  const handleForgot = () => {
    if (!email) { alert('Please enter your email first.'); return; }
    alert(`Password reset link sent to: ${email}`);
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
        <div className="w-full max-w-sm flex flex-col gap-6">
          <h2 className="text-center text-gray-900" style={{ fontSize: '2rem', fontWeight: 300 }}>sign in</h2>

          <form className="flex flex-col gap-4" onSubmit={handleSubmit} noValidate>
            {/* Email */}
            <div>
              <input
                type="email"
                placeholder="E-mail"
                value={email}
                onChange={e => { setEmail(e.target.value); setErrors(p => ({ ...p, email: '' })); }}
                className="w-full px-5 py-4 rounded-xl outline-none focus:ring-2 placeholder-gray-400 text-gray-800"
                style={{ backgroundColor: '#E2DDD4', border: errors.email ? '2px solid #ef4444' : '2px solid transparent' }}
              />
              {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
            </div>

            {/* Password */}
            <div>
              <div className="relative">
                <input
                  type="password"
                  placeholder="Password"
                  value={password}
                  onChange={e => { setPassword(e.target.value); setErrors(p => ({ ...p, password: '' })); }}
                  className="w-full px-5 py-4 rounded-xl outline-none focus:ring-2 placeholder-gray-400 text-gray-800 pr-36"
                  style={{ backgroundColor: '#E2DDD4', border: errors.password ? '2px solid #ef4444' : '2px solid transparent' }}
                />
                <button
                  type="button"
                  onClick={handleForgot}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-sm hover:underline"
                  style={{ color: '#F97316' }}
                >
                  Forgot password?
                </button>
              </div>
              {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password}</p>}
            </div>

            {/* Sign in button */}
            <button
              type="submit"
              className="w-full py-4 rounded-xl text-gray-900 hover:opacity-90 transition shadow mt-2"
              style={{ backgroundColor: AMBER, fontSize: '1.1rem' }}
              disabled={submitting}
            >
              {submitting ? 'Signing in...' : 'Sign in'}
            </button>
          </form>

          {serverError && (
            <p className="text-center text-red-600 text-sm">{serverError}</p>
          )}

          {/* Sign up link */}
          <p className="text-center text-gray-700 text-sm">
            Don't have an account?{' '}
            <Link to="/signup" className="hover:underline" style={{ color: '#F97316' }}>
              Sign up
            </Link>
          </p>

          {/* Social login */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="flex-1 h-px bg-gray-400/40" />
              <span className="text-gray-500 text-sm">Sign In with</span>
              <div className="flex-1 h-px bg-gray-400/40" />
            </div>
            <div className="flex justify-center gap-4">
              {/* Facebook */}
              <button
                type="button"
                onClick={() => handleSocial('Facebook')}
                className="w-11 h-11 rounded-xl flex items-center justify-center bg-blue-600 hover:bg-blue-700 transition shadow"
                title="Facebook"
              >
                <svg viewBox="0 0 24 24" className="w-5 h-5 fill-white">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
                </svg>
              </button>
              {/* LinkedIn */}
              <button
                type="button"
                onClick={() => handleSocial('LinkedIn')}
                className="w-11 h-11 rounded-xl flex items-center justify-center bg-blue-500 hover:bg-blue-600 transition shadow"
                title="LinkedIn"
              >
                <svg viewBox="0 0 24 24" className="w-5 h-5 fill-white">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z"/>
                  <circle cx="4" cy="4" r="2"/>
                </svg>
              </button>
              {/* Google */}
              <button
                type="button"
                onClick={() => handleSocial('Google')}
                className="w-11 h-11 rounded-xl flex items-center justify-center bg-white hover:bg-gray-50 transition shadow border border-gray-200"
                title="Google"
              >
                <svg viewBox="0 0 24 24" className="w-5 h-5">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
              </button>
            </div>
          </div>

          {/* Back to home */}
          <p className="text-center">
            <Link to="/" className="text-gray-500 text-sm hover:underline">← Back to Home</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

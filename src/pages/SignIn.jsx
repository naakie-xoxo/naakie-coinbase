import { useState } from 'react';
import { Link } from 'react-router-dom';

// ─── Coinbase C logo in white ─────────────────────────────────────────────────
const CoinbaseLogo = () => (
  <svg width="40" height="40" viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="12" r="12" fill="white" fillOpacity="0.15" />
    <path
      d="M12 5.5C8.41 5.5 5.5 8.41 5.5 12C5.5 15.59 8.41 18.5 12 18.5C14.84 18.5 17.27 16.77 18.22 14.3H15.43C14.67 15.39 13.42 16.1 12 16.1C9.74 16.1 7.9 14.26 7.9 12C7.9 9.74 9.74 7.9 12 7.9C13.42 7.9 14.67 8.61 15.43 9.7H18.22C17.27 7.23 14.84 5.5 12 5.5Z"
      fill="white"
    />
  </svg>
);

const PasskeyIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
    <circle cx="9" cy="7" r="4" />
    <path d="M3 21v-2a4 4 0 014-4h4" />
    <circle cx="18" cy="14" r="3" />
    <path d="M18 17v4M16 19h4" />
  </svg>
);

const GoogleIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"/>
    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
  </svg>
);

const AppleIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
  </svg>
);

const SignIn = () => {
  const [email, setEmail]               = useState('');
  const [emailFocused, setEmailFocused] = useState(false);
  const [cookieDismissed, setCookieDismissed] = useState(false);

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ backgroundColor: '#000000' }}
    >
      {/* ── Top-left logo ── */}
      <div className="px-8 pt-8 pb-0">
        <Link to="/"><CoinbaseLogo /></Link>
      </div>

      {/* ── Main content — left aligned, centered vertically ── */}
      <div className="flex-1 flex items-center justify-center px-4">
        <div className="w-full" style={{ maxWidth: '420px' }}>

          {/* Heading — LEFT aligned */}
          <h1
            className="text-white mb-10"
            style={{ fontWeight: 700, fontSize: '1.75rem', textAlign: 'left' }}
          >
            Sign in to Coinbase
          </h1>

          {/* Email label */}
          <label
            className="block text-white mb-2"
            style={{ fontWeight: 700, fontSize: '0.95rem' }}
          >
            Email
          </label>

          {/* Email input — border turns blue on focus */}
          <input
            type="email"
            placeholder="Your email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onFocus={() => setEmailFocused(true)}
            onBlur={() => setEmailFocused(false)}
            className="w-full px-5 py-4 rounded-xl bg-transparent text-white text-base focus:outline-none placeholder-gray-500 mb-5 transition-all"
            style={{
              border: emailFocused
                ? '1.5px solid #0052FF'
                : '1.5px solid rgba(255,255,255,0.45)',
              fontSize: '1rem',
            }}
          />

          {/* Continue button */}
          <button
            className="w-full py-4 rounded-full text-base mb-7 transition-opacity hover:opacity-90"
            style={{
              backgroundColor: '#1E2A56',
              color: 'black',
              fontWeight: 700,
              fontSize: '1rem',
            }}
          >
            Continue
          </button>

          {/* OR divider */}
          <div className="flex items-center gap-4 mb-7">
            <div className="flex-1 h-px" style={{ backgroundColor: 'rgba(255,255,255,0.2)' }} />
            <span style={{ color: '#9ca3af', fontSize: '0.85rem', fontWeight: 400 }}>OR</span>
            <div className="flex-1 h-px" style={{ backgroundColor: 'rgba(255,255,255,0.2)' }} />
          </div>

          {/* Passkey button */}
          <button
            className="w-full py-4 rounded-full text-white flex items-center relative mb-4 transition-opacity hover:opacity-90"
            style={{ backgroundColor: '#48494B', fontWeight: 700, fontSize: '1rem' }}
          >
            <span className="absolute left-5"><PasskeyIcon /></span>
            <span className="flex-1 text-center">Sign in with Passkey</span>
          </button>

          {/* Google button */}
          <button
            className="w-full py-4 rounded-full text-white flex items-center relative mb-4 transition-opacity hover:opacity-90"
            style={{ backgroundColor: '#3E424B', fontWeight: 700, fontSize: '1rem' }}
          >
            <span className="absolute left-5"><GoogleIcon /></span>
            <span className="flex-1 text-center">Sign in with Google</span>
          </button>

          {/* Apple button */}
          <button
            className="w-full py-4 rounded-full text-white flex items-center relative mb-10 transition-opacity hover:opacity-90"
            style={{ backgroundColor: '#3E424B', fontWeight: 700, fontSize: '1rem' }}
          >
            <span className="absolute left-5"><AppleIcon /></span>
            <span className="flex-1 text-center">Sign in with Apple</span>
          </button>

          {/* Don't have an account */}
          <p className="text-center mb-6" style={{ fontWeight: 700, fontSize: '1rem', color: 'white' }}>
            Don't have an account?{' '}
            <Link to="/signup" style={{ color: '#0052FF' }} className="hover:underline">
              Sign up
            </Link>
          </p>

          {/* Privacy note */}
          <p className="text-center leading-relaxed" style={{ color: '#9ca3af', fontSize: '0.8rem', fontWeight: 400 }}>
            Not your device? Use a private window.{' '}
            <a
              href="http://coinbase.com/legal/privacy"
              target="_blank"
              rel="noreferrer"
              className="underline hover:text-gray-300"
            >
              See our Privacy Policy for more info.
            </a>
          </p>

        </div>
      </div>

      {/* ── Cookie banner — pinned to bottom ── */}
      {!cookieDismissed && (
        <div
          className="w-full px-8 py-5 flex items-center justify-between gap-8"
          style={{ backgroundColor: '#818380' }}
        >
          <p
            className="text-white leading-relaxed"
            style={{ fontWeight: 500, fontSize: '0.8rem', maxWidth: '680px' }}
          >
            We use strictly necessary cookies to enable essential functions, such as security
            and authentication. For more information, see our{' '}
            <a
              href="https://www.coinbase.com/legal/cookie"
              target="_blank"
              rel="noreferrer"
              className="underline hover:opacity-80"
              style={{ color: '#93c5fd' }}
            >
              Cookie Policy
            </a>
            .
          </p>
          <button
            onClick={() => setCookieDismissed(true)}
            className="flex-shrink-0 px-7 py-2 rounded-full font-semibold transition-opacity hover:opacity-90"
            style={{ backgroundColor: '#0052FF', color: 'black', fontSize: '0.9rem' }}
          >
            Dismiss
          </button>
        </div>
      )}

    </div>
  );
};

export default SignIn;
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

// ─── Coinbase C logo in white ─────────────────────────────────────────────────
const CoinbaseLogo = ({ size = 40 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="12" r="12" fill="white" fillOpacity="0.15" />
    <path
      d="M12 5.5C8.41 5.5 5.5 8.41 5.5 12C5.5 15.59 8.41 18.5 12 18.5C14.84 18.5 17.27 16.77 18.22 14.3H15.43C14.67 15.39 13.42 16.1 12 16.1C9.74 16.1 7.9 14.26 7.9 12C7.9 9.74 9.74 7.9 12 7.9C13.42 7.9 14.67 8.61 15.43 9.7H18.22C17.27 7.23 14.84 5.5 12 5.5Z"
      fill="white"
    />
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

// ─── Personal icon (person with checkmark) ────────────────────────────────────
const PersonalIcon = () => (
  <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
    <circle cx="24" cy="16" r="8" fill="#4F8EF7"/>
    <rect x="14" y="28" width="14" height="16" rx="3" fill="#6b7280"/>
    <rect x="22" y="34" width="12" height="10" rx="3" fill="#6b7280"/>
    <circle cx="34" cy="36" r="7" fill="#1E2A56"/>
    <path d="M30 36l3 3 5-5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

// ─── Business icon (two people with coin) ────────────────────────────────────
const BusinessIcon = () => (
  <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
    <circle cx="18" cy="15" r="7" fill="#6b7280"/>
    <circle cx="30" cy="13" r="7" fill="#4F8EF7"/>
    <ellipse cx="18" cy="34" rx="10" ry="8" fill="#6b7280"/>
    <circle cx="30" cy="30" r="8" fill="#f59e0b" fillOpacity="0.9"/>
    <text x="30" y="34" textAnchor="middle" fill="white" fontSize="10" fontWeight="bold">$</text>
  </svg>
);

// ─── Developer icon (diamond/base shape) ─────────────────────────────────────
const DeveloperIcon = () => (
  <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
    <polygon points="24,6 42,18 42,30 24,42 6,30 6,18" fill="#4F8EF7" opacity="0.3"/>
    <polygon points="24,12 38,21 38,27 24,36 10,27 10,21" fill="#4F8EF7" opacity="0.6"/>
    <polygon points="24,18 32,23 32,25 24,30 16,25 16,23" fill="white"/>
  </svg>
);

// ─── Loading splash ───────────────────────────────────────────────────────────
const LoadingSplash = ({ onDone }) => {
  useEffect(() => {
    const t = setTimeout(onDone, 1600);
    return () => clearTimeout(t);
  }, [onDone]);

  return (
    <div
      className="fixed inset-0 flex items-center justify-center z-50"
      style={{ backgroundColor: '#000000' }}
    >
      <div style={{ animation: 'fadeInOut 1.6s ease-in-out forwards' }}>
        <CoinbaseLogo size={64} />
      </div>
      <style>{`
        @keyframes fadeInOut {
          0%   { opacity: 0; transform: scale(0.85); }
          40%  { opacity: 1; transform: scale(1); }
          80%  { opacity: 1; transform: scale(1); }
          100% { opacity: 0; transform: scale(1.05); }
        }
      `}</style>
    </div>
  );
};

// ─── Account type picker ──────────────────────────────────────────────────────
const AccountPicker = ({ onSelect }) => (
  <div
    className="min-h-screen flex flex-col"
    style={{ backgroundColor: '#0A0B0D' }}
  >
    <div className="px-8 pt-8">
      <Link to="/"><CoinbaseLogo /></Link>
    </div>

    <div className="flex-1 flex items-center justify-center px-4">
      <div className="w-full" style={{ maxWidth: '500px' }}>

        <h1
          className="text-white mb-10"
          style={{ fontWeight: 700, fontSize: '2rem', lineHeight: '1.2' }}
        >
          What kind of account are you creating?
        </h1>

        {/* Personal */}
        <button
          onClick={() => onSelect('personal')}
          className="w-full flex items-center gap-5 px-6 py-5 rounded-2xl mb-4 text-left transition-all hover:border-gray-500"
          style={{ border: '1px solid #2d2d2d', backgroundColor: 'transparent' }}
        >
          <PersonalIcon />
          <div>
            <p className="text-white font-bold text-base">Personal</p>
            <p className="text-gray-400 text-sm mt-0.5">Trade crypto as an individual.</p>
          </div>
        </button>

        {/* Business */}
        <button
          onClick={() => onSelect('business')}
          className="w-full flex items-center gap-5 px-6 py-5 rounded-2xl mb-4 text-left transition-all hover:border-gray-500"
          style={{ border: '1px solid #2d2d2d', backgroundColor: 'transparent' }}
        >
          <BusinessIcon />
          <div>
            <p className="text-white font-bold text-base">Business</p>
            <p className="text-gray-400 text-sm mt-0.5">Manage teams and portfolios, accept crypto payments, access APIs, and more</p>
          </div>
        </button>

        {/* Developer */}
        <button
          onClick={() => onSelect('developer')}
          className="w-full flex items-center gap-5 px-6 py-5 rounded-2xl text-left transition-all hover:border-gray-500"
          style={{ border: '1px solid #2d2d2d', backgroundColor: 'transparent' }}
        >
          <DeveloperIcon />
          <div>
            <p className="text-white font-bold text-base">Developer</p>
            <p className="text-gray-400 text-sm mt-0.5">Build onchain using developer tooling.</p>
          </div>
        </button>

      </div>
    </div>
  </div>
);

// ─── Create account form ──────────────────────────────────────────────────────
const CreateAccountForm = () => {
  const [email, setEmail]               = useState('');
  const [emailFocused, setEmailFocused] = useState(false);

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ backgroundColor: '#000000' }}
    >
      <div className="px-8 pt-8">
        <Link to="/"><CoinbaseLogo /></Link>
      </div>

      <div className="flex-1 flex items-center justify-center px-4">
        <div className="w-full" style={{ maxWidth: '420px' }}>

          {/* Heading */}
          <h1
            className="text-white mb-3"
            style={{ fontWeight: 700, fontSize: '1.75rem', textAlign: 'left' }}
          >
            Create your account
          </h1>

          {/* Subtext */}
          <p
            className="mb-8"
            style={{ color: '#9ca3af', fontSize: '0.95rem', fontWeight: 400 }}
          >
            Access all that Coinbase has to offer with a single account.
          </p>

          {/* Email label */}
          <label
            className="block text-white mb-2"
            style={{ fontWeight: 700, fontSize: '0.95rem' }}
          >
            Email
          </label>

          {/* Email input */}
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
            }}
          />

          {/* Continue */}
          <button
            className="w-full py-4 rounded-full mb-7 transition-opacity hover:opacity-90"
            style={{ backgroundColor: '#1E2A56', color: 'black', fontWeight: 700, fontSize: '1rem' }}
          >
            Continue
          </button>

          {/* OR divider */}
          <div className="flex items-center gap-4 mb-7">
            <div className="flex-1 h-px" style={{ backgroundColor: 'rgba(255,255,255,0.2)' }} />
            <span style={{ color: '#9ca3af', fontSize: '0.85rem' }}>OR</span>
            <div className="flex-1 h-px" style={{ backgroundColor: 'rgba(255,255,255,0.2)' }} />
          </div>

          {/* Google */}
          <button
            className="w-full py-4 rounded-full text-white flex items-center relative mb-4 transition-opacity hover:opacity-90"
            style={{ backgroundColor: '#3E424B', fontWeight: 700, fontSize: '1rem' }}
          >
            <span className="absolute left-5"><GoogleIcon /></span>
            <span className="flex-1 text-center">Sign up with Google</span>
          </button>

          {/* Apple */}
          <button
            className="w-full py-4 rounded-full text-white flex items-center relative mb-10 transition-opacity hover:opacity-90"
            style={{ backgroundColor: '#3E424B', fontWeight: 700, fontSize: '1rem' }}
          >
            <span className="absolute left-5"><AppleIcon /></span>
            <span className="flex-1 text-center">Sign up with Apple</span>
          </button>

          {/* Already have account */}
          <p className="text-center mb-6" style={{ fontWeight: 700, fontSize: '1rem', color: 'white' }}>
            Already have an account?{' '}
            <Link to="/signin" style={{ color: '#0052FF' }} className="hover:underline">
              Sign in
            </Link>
          </p>

          {/* Legal note */}
          <p className="text-center leading-relaxed" style={{ color: '#9ca3af', fontSize: '0.8rem', fontWeight: 400 }}>
            By creating an account you certify that you are over the age of 18
            and agree to our{' '}
            <a href="http://coinbase.com/legal/privacy" target="_blank" rel="noreferrer" className="underline hover:text-gray-300">
              Privacy Policy
            </a>
            {' '}and{' '}
            <a href="https://www.coinbase.com/legal/cookie" target="_blank" rel="noreferrer" className="underline hover:text-gray-300">
              Cookie Policy
            </a>
            .
          </p>

        </div>
      </div>
    </div>
  );
};

// ─── Main SignUp component ────────────────────────────────────────────────────
const SignUp = () => {
  const [phase, setPhase] = useState(
  window.location.search.includes('direct') ? 'form' : 'loading'
);

  // After splash, show picker
  const handleSplashDone = () => setPhase('picker');

  // After picking account type, show form
  const handleAccountSelect = () => setPhase('form');

  if (phase === 'loading') return <LoadingSplash onDone={handleSplashDone} />;
  if (phase === 'picker')  return <AccountPicker onSelect={handleAccountSelect} />;
  return <CreateAccountForm />;
};

export default SignUp;
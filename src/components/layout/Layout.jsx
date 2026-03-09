import { Outlet, Link } from 'react-router-dom';
import Navbar from './Navbar';

// ─── Footer link data ────────────────────────────────────────────────────────
const footerColumns = [
  {
    sections: [
      {
        heading: 'Company',
        links: ['About', 'Careers', 'Affiliates', 'Blog', 'Press', 'Security', 'Investors', 'Vendors', 'Legal & privacy', 'Cookie policy', 'Cookie preferences', 'Digital Asset Disclosures'],
      },
      {
        heading: 'Learn',
        links: [
          { label: 'Explore', to: '/explore' },
          'Market statistics', 'Coinbase Bytes newsletter',
          { label: 'Crypto basics', to: '/learn' },
          { label: 'Tips & tutorials', to: '/learn' },
          'Crypto glossary', 'Market updates',
          { label: 'What is Bitcoin?', to: '/learn' },
          { label: 'What is crypto?', to: '/learn' },
          { label: 'What is a blockchain?', to: '/learn' },
          'How to set up a crypto wallet?', 'How to send crypto?', 'Taxes',
        ],
      },
    ],
  },
  {
    sections: [
      {
        heading: 'Individuals',
        links: ['Buy & sell', 'Earn free crypto', 'Base App', 'Coinbase One', 'Debit Card'],
      },
      {
        heading: 'Businesses',
        links: ['Asset Listings', 'Coinbase Business', 'Payments', 'Commerce', 'Token Manager'],
      },
      {
        heading: 'Institutions',
        links: ['Prime', 'Staking', 'Exchange', 'International Exchange', 'Derivatives Exchange', 'Verified Pools'],
      },
    ],
  },
  {
    sections: [
      {
        heading: 'Developers',
        links: ['Developer Platform', 'Base', 'Server Wallets', 'Embedded Wallets', 'Base Accounts (Smart Wallets)', 'Onramp & Offramp', 'x402', 'Trade API', 'Paymaster', 'OnchainKit', 'Data API', 'Verifications', 'Node', 'AgentKit', 'Staking', 'Faucet', 'Exchange API', 'International Exchange API', 'Prime API', 'Derivatives API'],
      },
    ],
  },
  {
    sections: [
      {
        heading: 'Support',
        links: [
          { label: 'Help center', to: '/asset/help' },
          'Contact us', 'Create account', 'ID verification', 'Account information', 'Payment methods', 'Account access',
          { label: 'Supported crypto', to: '/explore' },
          'Status',
        ],
      },
      {
        heading: 'Asset prices',
        links: ['Bitcoin price', 'Ethereum price', 'Solana price', 'XRP price'],
      },
      {
        heading: 'Stock prices',
        links: ['NVIDIA price', 'Apple price', 'Microsoft price', 'Amazon price'],
      },
    ],
  },
];

// ─── Social icons (inline SVG so no image dependency) ───────────────────────
const SocialIcons = () => (
  <div className="flex items-center gap-5 mb-8">
    {/* X (Twitter) */}
    <a href="https://x.com/coinbase" target="_blank" rel="noreferrer"
      className="text-black hover:text-gray-600 transition-colors">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.747l7.73-8.835L1.254 2.25H8.08l4.253 5.622 5.91-5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
      </svg>
    </a>
    {/* LinkedIn */}
    <a href="https://www.linkedin.com/company/coinbase" target="_blank" rel="noreferrer"
    className="text-black hover:text-gray-600 transition-colors">
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
      </svg>
    </a>
    {/* Instagram */}
    <a href="https://www.instagram.com/coinbase" target="_blank" rel="noreferrer"
    className="text-black hover:text-gray-600 transition-colors">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
      </svg>
    </a>
    {/* TikTok */}
    <a href="https://www.tiktok.com/@coinbase" target="_blank" rel="noreferrer"
    className="text-black hover:text-gray-600 transition-colors">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
        <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.32 6.32 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.18 8.18 0 004.78 1.52V6.75a4.85 4.85 0 01-1.01-.06z"/>
      </svg>
    </a>
  </div>
);

// ─── Layout ──────────────────────────────────────────────────────────────────
const Layout = () => {
  return (
    <div className="min-h-screen bg-white font-sans text-gray-900">
      <Navbar />
      <main>
        <Outlet />
      </main>

      {/* ── FOOTER ── */}
      <footer style={{ backgroundColor: '#E8E8E8' }} className="pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-6 lg:px-16">

          {/* 4 columns — starts halfway right with an empty left offset */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1fr_2fr_2fr_1fr_2fr] gap-8 mb-16">

            {/* Empty spacer column on large screens */}
            <div className="hidden lg:block" />

            {footerColumns.map((col, colIndex) => (
              <div key={colIndex} className="flex flex-col gap-8">
                {col.sections.map((section, secIndex) => (
                  <div key={secIndex}>
                    <h4
                      className="text-gray-900 mb-3 text-base"
                      style={{ fontWeight: 700 }}
                    >
                      {section.heading}
                    </h4>
                    <ul className="flex flex-col gap-2">
                      {section.links.map((link) => {
                        const label = typeof link === 'string' ? link : link.label;
                        const to = typeof link === 'string' ? null : link.to;
                        return (
                          <li key={label}>
                            {to ? (
                              <Link
                                to={to}
                                className="text-base text-gray-900 hover:text-gray-900 transition-colors"
                                style={{ fontWeight: 400 }}
                              >
                                {label}
                              </Link>
                            ) : (
                              <a
                                href="#"
                                className="text-base text-gray-900 hover:text-gray-900 transition-colors"
                                style={{ fontWeight: 400 }}
                              >
                                {label}
                              </a>
                            )}
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                ))}
              </div>
            ))}
          </div>

          {/* Social icons */}
          <SocialIcons />

          {/* Divider — doesn't touch edges */}
          <div className="border-t border-gray-400 mb-6" />

          {/* Bottom bar */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <p className="text-sm text-gray-500">
              © 2026 Coinbase&nbsp;&nbsp;•&nbsp;&nbsp;
              <a href="#" className="hover:text-gray-900 transition-colors">Privacy</a>
              &nbsp;&nbsp;•&nbsp;&nbsp;
              <a href="#" className="hover:text-gray-900 transition-colors">Terms & Conditions</a>
            </p>
            <div className="flex items-center gap-2 text-sm text-gray-500">
              {/* Globe icon */}
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10"/>
                <path d="M2 12h20M12 2a15.3 15.3 0 010 20M12 2a15.3 15.3 0 000 20"/>
              </svg>
              <span>Global • English</span>
            </div>
          </div>

        </div>
      </footer>
    </div>
  );
};

export default Layout;
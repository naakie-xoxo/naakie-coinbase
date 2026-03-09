import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

/* ─── Inline SVG icons ───────────────────────────────────────── */
const SearchIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8" />
    <path d="M21 21l-4.35-4.35" />
  </svg>
);

const InfoIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="12" cy="12" r="10" stroke="#0052FF" strokeWidth="2" />
    <path d="M12 16v-4M12 8h.01" stroke="#0052FF" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

const ChatIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
  </svg>
);

const ChevronRight = () => (
  <svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 4l4 4-4 4" />
  </svg>
);

/* ─── Sidebar link component ─────────────────────────────────── */
function SidebarLink({ href, children, active }) {
  return (
    <li>
      <a
        href={href}
        className={`block py-1.5 text-sm transition-colors ${
          active
            ? 'text-gray-900 font-semibold'
            : 'text-gray-500 hover:text-gray-900'
        }`}
      >
        {children}
      </a>
    </li>
  );
}

/* ─── Main Component ─────────────────────────────────────────── */
const AssetDetail = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeSection, setActiveSection] = useState('explore-page');

  /* Track which section is visible for sidebar highlight */
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['explore-page', 'exchange-asset-page'];
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 180 && rect.bottom > 180) {
            setActiveSection(id);
            break;
          }
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-white">

      {/* ── SEARCH BAR ── */}
      <div className="max-w-[1228px] mx-auto px-6 pt-10">
        <div className="relative max-w-full">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-900">
            <SearchIcon />
          </span>
          <input
            type="search"
            placeholder="Search articles"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-4 bg-gray-100 rounded-full text-base text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-600 transition-shadow"
          />
        </div>
      </div>

      {/* ── TWO-COLUMN LAYOUT ── */}
      <div className="max-w-[1228px] mx-auto px-6 w-full flex flex-col lg:flex-row">

        {/* ═══ MAIN COLUMN (2/3) ═══ */}
        <section className="w-full lg:max-w-[66.666%]">

          {/* Breadcrumb */}
          <nav className="mt-9 flex items-center gap-1.5 text-sm text-gray-500 overflow-x-auto whitespace-nowrap scrollbar-hide">
            <Link to="/" className="text-blue-600 hover:underline">Coinbase Help Center</Link>
            <ChevronRight />
            <span className="text-blue-600 hover:underline cursor-pointer">Getting started</span>
            <ChevronRight />
            <span className="text-gray-900 font-medium">Crypto asset details</span>
          </nav>

          {/* Headline */}
          <header className="mt-9 sm:mt-[75px]">
            <h1 className="text-[1.75rem] sm:text-[2.5rem] font-medium leading-tight text-[#0a0b0d]">
              Crypto asset details
            </h1>
          </header>

          {/* ── ARTICLE CONTENT ── */}
          <main className="mt-8 sm:mt-12 mb-12">
            <article className="text-[#0a0b0d] text-base leading-relaxed">

              <p>
                Customers can find detailed information about crypto assets on Coinbase, including
                market prices, market caps, supported networks, trading pairs, and withdrawal limits.
              </p>

              {/* ─ Section: Explore page ─ */}
              <h2
                id="explore-page"
                className="text-xl sm:text-[1.75rem] font-medium leading-snug text-[#050f19] mt-[60px] scroll-mt-28"
              >
                Explore page
              </h2>

              <p className="mt-5">
                The{' '}
                <a
                  href="https://www.coinbase.com/explore"
                  className="text-blue-600 hover:underline"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Explore page
                </a>{' '}
                offers a searchable list of cryptocurrencies with current market prices and market caps.
              </p>

              <ul className="mt-4 pl-5 space-y-4 list-disc marker:text-gray-400">
                <li className="pl-1">
                  <p>
                    Use the <b>All Assets</b> filter and select{' '}
                    <b>Tradable</b> to see assets that are supported on Coinbase.
                  </p>
                </li>
                <li className="pl-1">
                  <p>Add assets to your watchlist by selecting the star icon.</p>
                </li>
                <li className="pl-1">
                  <p>View detailed information by selecting the asset's name or icon.</p>
                </li>
              </ul>

              {/* Video embed placeholder */}
              <div className="mt-12">
                <div className="relative w-full pb-[56.25%] bg-gray-100 rounded-xl overflow-hidden">
                  <iframe
                    className="absolute inset-0 w-full h-full"
                    src="https://player.vimeo.com/video/1066942877"
                    title="Crypto asset details video"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              </div>

              {/* ─ Section: Exchange asset page ─ */}
              <h2
                id="exchange-asset-page"
                className="text-xl sm:text-[1.75rem] font-medium leading-snug text-[#050f19] mt-[60px] scroll-mt-28"
              >
                Exchange asset page
              </h2>

              <p className="mt-5">
                The{' '}
                <a
                  href="https://exchange.coinbase.com/assets"
                  className="text-blue-600 hover:underline"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Exchange
                </a>{' '}
                asset page contains similar asset information to the{' '}
                <a
                  href="https://www.coinbase.com/explore"
                  className="text-blue-600 hover:underline"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Explore page
                </a>
                , as well as:
              </p>

              <ul className="mt-4 pl-5 space-y-4 list-disc marker:text-gray-400">
                <li className="pl-1"><p>Supported networks</p></li>
                <li className="pl-1"><p>Trading pairs</p></li>
                <li className="pl-1"><p>Minimum/maximum withdrawal amounts</p></li>
              </ul>

              {/* ─ Info banner ─ */}
              <div className="mt-6 flex gap-3 bg-[#f5f8ff] rounded-2xl p-4" style={{ minWidth: 320 }}>
                <div className="shrink-0 mt-0.5">
                  <InfoIcon />
                </div>
                <div className="text-sm leading-relaxed text-[#0a0b0d]">
                  <ul className="pl-5 space-y-3 list-disc marker:text-gray-400">
                    <li>
                      Content on trade, price, and exchange pages is for informational purposes only
                      and does not constitute a recommendation by Coinbase to buy, sell, or hold any
                      security, financial product, or instrument referenced in the content.
                    </li>
                    <li>
                      Price pages may contain third-party content, including news articles, user
                      reviews, and links to resources like the asset's official website or whitepaper.
                      Coinbase is not affiliated with third parties and is not responsible for the
                      content. Third-party and/or user content is not financial or investment advice.
                      Learn more about asset ratings and reviews{' '}
                      <a href="#" className="text-blue-600 hover:underline">
                        here
                      </a>
                      .
                    </li>
                  </ul>
                </div>
              </div>
            </article>
          </main>

          {/* ── NEED MORE HELP? ── */}
          <div className="mb-16">
            <h2 className="text-xl font-semibold text-[#0a0b0d] mb-4">
              Need more help?
            </h2>

            <button
              className="w-full flex items-center justify-between p-4 rounded-xl hover:bg-gray-50 transition-colors group border border-transparent hover:border-gray-100"
              type="button"
            >
              <div className="flex flex-col items-start gap-0.5">
                <span className="text-base font-semibold text-[#0a0b0d]">Start a chat</span>
                <span className="text-sm text-gray-500">Chat with our virtual assistant</span>
              </div>
              <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 group-hover:bg-gray-200 transition-colors">
                <ChatIcon />
              </div>
            </button>
          </div>
        </section>

        {/* ═══ SIDEBAR COLUMN (1/3) ═══ */}
        <aside className="hidden lg:block w-[33.333%] ml-8 sticky top-[118px] self-start mt-[107px]">
          <ul className="space-y-1 border-l-2 border-gray-200 pl-4">
            <SidebarLink href="#explore-page" active={activeSection === 'explore-page'}>
              Explore page
            </SidebarLink>
            <SidebarLink href="#exchange-asset-page" active={activeSection === 'exchange-asset-page'}>
              Exchange asset page
            </SidebarLink>
          </ul>
        </aside>
      </div>
    </div>
  );
};

export default AssetDetail;
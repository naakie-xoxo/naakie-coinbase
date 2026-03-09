import { useState, useRef } from 'react';
import { cryptoAssets, marketStats, topMovers, newOnCoinbase } from '../data/cryptoData';

// helpers

function CoinIcon({ coin, size = 'md' }) {
  const [logoFailed, setLogoFailed] = useState(false);
  const dim = size === 'sm' ? 'w-7 h-7 text-xs' : 'w-9 h-9 text-xs';
  
  if (coin.logo && !logoFailed) {
    return (
      <img
        src={coin.logo}
        alt={coin.symbol}
        className={`${size === 'sm' ? 'w-7 h-7' : 'w-9 h-9'} rounded-full object-contain shrink-0`}
        onError={() => setLogoFailed(true)}
      />
    );
  }
  return (
    <div
      className={`${dim} rounded-full flex items-center justify-center font-bold text-white shrink-0`}
      style={{ backgroundColor: coin.color || '#4b5563' }}
    >
      {coin.symbol.slice(0, 2)}
    </div>
  );
}

function ChangeTag({ change, up, size = 'sm' }) {
  if (up === null || up === undefined) return <span className="text-xs text-gray-500">{change}</span>;
  const colr = up ? 'text-green-600' : 'text-red-500';
  const txt = size === 'lg' ? 'text-sm' : 'text-xs';
  return (
    <span className={`${colr} ${txt} font-semibold inline-flex items-center gap-0.5`}>
      {up ? (
        <svg className="w-3 h-3" viewBox="0 0 16 16" fill="currentColor"><path d="M8 3l5 6H3z" /></svg>
      ) : (
        <svg className="w-3 h-3" viewBox="0 0 16 16" fill="currentColor"><path d="M8 13L3 7h10z" /></svg>
      )}
      {change}
    </span>
  );
}

function Sparkline({ up }) {
  const green = '#16a34a';
  const red = '#dc2626';
  const gray = '#9ca3af';
  const upPath = 'M0,30 C10,28 20,20 30,22 C40,24 50,10 60,8 C70,6 80,12 90,4 C95,2 100,0 110,2';
  const downPath = 'M0,4 C10,6 20,8 30,10 C40,14 50,20 60,22 C70,24 80,28 90,30 C100,32 110,34 120,36';
  const color = up === true ? green : up === false ? red : gray;
  return (
    <svg width="68" height="36" viewBox="0 0 120 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d={up !== false ? upPath : downPath} stroke={color} strokeWidth="2.5" fill="none" strokeLinecap="round" />
    </svg>
  );
}

// Market Stats Carousel (horizontal scroll with arrows)
function MarketStatsCarousel() {
  const scrollRef = useRef(null);
  const scroll = (dir) => {
    if (scrollRef.current) scrollRef.current.scrollBy({ left: dir * 280, behavior: 'smooth' });
  };

  return (
    <div className="mt-6">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-lg font-bold text-gray-900">Market stats</h2>
        <div className="flex gap-1">
          <button onClick={() => scroll(-1)} className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gray-100 transition-colors text-gray-600">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M10.5 3L5.5 8l5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </button>
          <button onClick={() => scroll(1)} className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gray-100 transition-colors text-gray-600">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M5.5 3l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </button>
        </div>
      </div>

      {/* Description */}
      <p className="text-sm text-gray-500 mb-4 max-w-3xl leading-relaxed">
        The overall crypto market is growing this week. As of today, the total crypto market
        capitalization is 24.56 trillion, representing a 6.35% increase from last week.
        <button className="text-blue-600 font-semibold ml-1 hover:underline">Read more</button>
      </p>

      <div ref={scrollRef} className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
        {marketStats.map((stat) => (
          <div
            key={stat.label}
            className="shrink-0 bg-gray-50 border border-gray-200 rounded-2xl px-5 py-4 min-w-68"
          >
            <p className="text-xs text-gray-500 mb-1">{stat.label}</p>
            <div className="flex items-center gap-2">
              <p className="text-base font-bold text-gray-900">{stat.value}</p>
              {stat.change && <ChangeTag change={stat.change} up={stat.up} />}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// Price Table
function PriceTable({ data, searchQuery }) {
  const filtered = data.filter(
    (c) =>
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.symbol.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
      {/* Filter row */}
      <div className="flex items-center gap-3 px-4 py-3 border-b border-gray-200">
        <button className="flex items-center gap-1 px-3 py-1.5 bg-gray-100 rounded-full text-sm font-semibold text-gray-700 hover:bg-gray-200 transition-colors">
          All assets
          <svg width="12" height="12" viewBox="0 0 16 16" fill="currentColor"><path d="M8 11L3 6h10z" /></svg>
        </button>
        <button className="flex items-center gap-1 px-3 py-1.5 bg-gray-100 rounded-full text-sm text-gray-500 hover:bg-gray-200 transition-colors">
          1D
          <svg width="12" height="12" viewBox="0 0 16 16" fill="currentColor"><path d="M8 11L3 6h10z" /></svg>
        </button>
        <button className="flex items-center gap-1 px-3 py-1.5 bg-gray-100 rounded-full text-sm text-gray-500 hover:bg-gray-200 transition-colors">
          GHS
          <svg width="12" height="12" viewBox="0 0 16 16" fill="currentColor"><path d="M8 11L3 6h10z" /></svg>
        </button>
        <button className="flex items-center gap-1 px-3 py-1.5 bg-gray-100 rounded-full text-sm text-gray-500 hover:bg-gray-200 transition-colors">
          10 rows
          <svg width="12" height="12" viewBox="0 0 16 16" fill="currentColor"><path d="M8 11L3 6h10z" /></svg>
        </button>
      </div>

      {/* Column headers - desktop */}
      <div className="hidden sm:grid grid-cols-[1fr_8rem_6rem_5rem_7rem_6rem_5rem] items-center gap-4 px-4 py-3 bg-gray-50 border-b border-gray-200 text-xs font-semibold text-gray-400 uppercase tracking-wider">
        <span>Asset</span>
        <span className="text-right">Market price</span>
        <span className="text-center">Chart</span>
        <span className="text-right">Change</span>
        <span className="text-right">Mkt cap</span>
        <span className="text-right">Volume</span>
        <span className="text-right">Actions</span>
      </div>
      {/* Column headers - mobile */}
      <div className="flex items-center justify-between px-4 py-3 bg-gray-50 border-b border-gray-200 text-xs font-semibold text-gray-400 uppercase tracking-wider sm:hidden">
        <span>Asset</span><span>Price / Change</span>
      </div>

      {/* Rows */}
      {filtered.length > 0 ? (
        filtered.map((coin) => (
          <div
            key={coin.id || coin.symbol}
            className="grid grid-cols-[1fr_auto] sm:grid-cols-[1fr_8rem_6rem_5rem_7rem_6rem_5rem] items-center gap-2 sm:gap-4 px-4 py-3 border-b border-gray-100 hover:bg-gray-50 transition-colors group cursor-pointer"
          >
            {/* Asset name */}
            <div className="flex items-center gap-3 min-w-0">
              <CoinIcon coin={coin} />
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-gray-900 truncate">{coin.name}</p>
                <p className="text-xs text-gray-400 truncate">{coin.symbol}</p>
              </div>
            </div>

            {/* Price (mobile shows here, desktop below) */}
            <div className="flex flex-col items-end gap-0.5 sm:hidden min-w-0">
              <p className="text-sm font-semibold text-gray-900 truncate">{coin.price}</p>
              <ChangeTag change={coin.change} up={coin.up} />
            </div>

            {/* Market price - desktop */}
            <div className="text-right hidden sm:block min-w-0">
              <p className="text-sm font-semibold text-gray-900 truncate">{coin.price}</p>
            </div>

            {/* Chart */}
            <div className="hidden sm:flex justify-center">
              <Sparkline up={coin.up} />
            </div>

            {/* Change */}
            <div className="text-right hidden sm:flex justify-end min-w-0">
              <ChangeTag change={coin.change} up={coin.up} />
            </div>

            {/* Market cap */}
            <div className="text-right hidden sm:block min-w-0">
              <p className="text-xs text-gray-500 truncate">{coin.marketCap ?? '\u2014'}</p>
            </div>

            {/* Volume */}
            <div className="text-right hidden sm:block min-w-0">
              <p className="text-xs text-gray-500 truncate">{coin.volume24h ?? '\u2014'}</p>
            </div>

            {/* Trade button */}
            <div className="hidden sm:flex justify-end">
              <button className="px-3 py-1.5 text-xs font-semibold rounded-full bg-blue-600 text-white hover:bg-blue-700 transition-colors opacity-0 group-hover:opacity-100">
                Trade
              </button>
            </div>
          </div>
        ))
      ) : (
        <div className="p-10 text-center text-gray-400 text-sm">
          No assets found for &ldquo;{searchQuery}&rdquo;
        </div>
      )}

      {/* Pagination */}
      <div className="flex items-center justify-between px-4 py-4 border-t border-gray-100">
        <div className="flex items-center gap-2">
          {[1, 2, 3].map((p) => (
            <button
              key={p}
              className={`w-8 h-8 rounded-full text-sm font-semibold ${
                p === 1
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-500 hover:bg-gray-100'
              }`}
            >
              {p}
            </button>
          ))}
          <span className="text-gray-400 text-sm">...</span>
          <button className="w-8 h-8 rounded-full text-sm font-semibold text-gray-500 hover:bg-gray-100">
            1,880
          </button>
        </div>
        <p className="text-xs text-gray-400">1-10 of 18,798 assets</p>
      </div>
    </div>
  );
}

// Top Movers Carousel
function TopMoversCarousel({ compact = false }) {
  const scrollRef = useRef(null);
  const scroll = (dir) => {
    if (scrollRef.current) scrollRef.current.scrollBy({ left: dir * 180, behavior: 'smooth' });
  };

  return (
    <div className={compact ? '' : 'mt-8'}>
      <div className="flex items-center justify-between mb-3">
        <div>
          <h2 className="text-lg font-bold text-gray-900">Top movers</h2>
          <p className="text-xs text-gray-500">24hr change</p>
        </div>
        <div className="flex gap-1">
          <button onClick={() => scroll(-1)} className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gray-100 transition-colors text-gray-600">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M10.5 3L5.5 8l5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </button>
          <button onClick={() => scroll(1)} className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gray-100 transition-colors text-gray-600">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M5.5 3l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </button>
        </div>
      </div>
      <div ref={scrollRef} className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
        {topMovers.map((coin) => (
          <div
            key={coin.symbol}
            className={`${compact ? 'w-32 p-3 rounded-xl' : 'w-36 p-4 rounded-2xl'} shrink-0 bg-gray-50 border border-gray-100 hover:shadow-md flex flex-col justify-between gap-3 transition-shadow cursor-pointer`}
          >
            <CoinIcon coin={coin} size="sm" />
            <div className="min-w-0">
              <p className="text-xs text-gray-500 truncate">{coin.symbol}</p>
              <ChangeTag change={coin.change} up={coin.up} size="lg" />
              <p className="text-xs font-semibold text-gray-900 mt-0.5 truncate">{coin.price}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// New on Coinbase Carousel
function NewOnCoinbaseCarousel({ compact = false }) {
  const scrollRef = useRef(null);
  const scroll = (dir) => {
    if (scrollRef.current) scrollRef.current.scrollBy({ left: dir * 180, behavior: 'smooth' });
  };

  return (
    <div className={compact ? '' : 'mt-8'}>
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-lg font-bold text-gray-900">New on Coinbase</h2>
        <div className="flex gap-1">
          <button onClick={() => scroll(-1)} className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gray-100 transition-colors text-gray-600">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M10.5 3L5.5 8l5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </button>
          <button onClick={() => scroll(1)} className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gray-100 transition-colors text-gray-600">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M5.5 3l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </button>
        </div>
      </div>
      <div ref={scrollRef} className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
        {newOnCoinbase.map((coin) => (
          <div
            key={coin.symbol}
            className={`${compact ? 'w-40 p-3 rounded-xl' : 'w-44 p-4 rounded-2xl'} shrink-0 bg-gray-50 border border-gray-100 hover:shadow-md flex flex-col gap-2 transition-shadow cursor-pointer`}
          >
            <CoinIcon coin={coin} size="sm" />
            <div className="min-w-0">
              <p className="text-xs font-semibold text-gray-900 truncate">{coin.symbol}</p>
              <p className="text-xs text-gray-500 truncate">{coin.name}</p>
              <p className="text-[10px] text-gray-400 mt-1 truncate">{coin.addedDate}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function GetStartedCard() {
  return (
    <div className="bg-blue-600 rounded-2xl p-5 text-white relative overflow-hidden">
      <p className="text-xl font-bold">Get started</p>
      <p className="text-sm text-blue-100 mt-1">Create your account today</p>
      <button className="mt-5 px-4 py-2 rounded-full bg-white text-gray-900 text-sm font-semibold hover:bg-blue-50 transition-colors">
        Sign up
      </button>
      <div className="absolute -right-2 top-5 w-14 h-14 rounded-full bg-yellow-300/90" />
      <div className="absolute right-12 top-14 w-10 h-10 rounded-full bg-emerald-400/75" />
      <div className="absolute right-5 top-3 w-8 h-8 rounded-full bg-blue-300/70" />
    </div>
  );
}

// CTA banner
function CtaBanner() {
  return (
    <div className="mt-8 bg-blue-600 rounded-2xl p-6 sm:p-8 text-white">
      <p className="text-lg font-bold mb-2">Create a Coinbase account to trade crypto. It&apos;s quick, easy, and secure.</p>
      <button className="mt-2 px-6 py-2.5 bg-white text-blue-600 font-semibold rounded-full hover:bg-blue-50 transition-colors text-sm">
        Start Trading
      </button>
    </div>
  );
}

// Main page
const Explore = () => {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="mt-16 bg-gray-50 min-h-screen border-t border-gray-200 overflow-x-hidden">
      <div className="grid lg:grid-cols-[1fr_320px]">
        <div className="bg-gray-50 border-b border-gray-200 px-5 sm:px-7 lg:px-9 py-10 min-w-0">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5 min-w-0">
            <div>
              <h1 className="text-4xl sm:text-5xl font-medium text-gray-900 tracking-tight">Explore crypto</h1>
              <div className="mt-3 flex items-center gap-2 flex-wrap">
                <span className="text-sm font-semibold text-gray-500 uppercase tracking-wide">Coinbase 50 Index</span>
                <div className="flex items-center gap-1.5 bg-green-50 px-3 py-1 rounded-full">
                  <svg className="w-4 h-4 text-green-600" viewBox="0 0 16 16" fill="currentColor">
                    <path d="M8 3l5 6H3z" />
                  </svg>
                  <span className="text-base font-bold text-green-600">5.38%</span>
                </div>
                <span className="text-sm text-gray-500">24hrs</span>
              </div>
            </div>
            <div className="relative shrink-0 w-full lg:w-125 max-w-full">
              <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" />
                </svg>
              </div>
              <input
                type="search"
                placeholder="Search for an asset"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2.5 bg-gray-200/80 rounded-full border border-transparent focus:border-blue-500 focus:bg-white focus:outline-none text-sm transition-all"
              />
            </div>
          </div>
        </div>

        <aside className="hidden lg:block border-l border-b border-gray-200 p-6 bg-gray-50">
          <GetStartedCard />
        </aside>

        <div className="bg-gray-50 border-b border-gray-200 px-5 sm:px-7 lg:px-9 py-7 min-w-0">
          <MarketStatsCarousel />
        </div>

        <aside className="hidden lg:block border-l border-b border-gray-200 p-6 bg-gray-50">
          <TopMoversCarousel compact />
        </aside>

        <div className="bg-gray-50 px-5 sm:px-7 lg:px-9 py-7 min-w-0">
          <div className="mb-5">
            <div className="flex items-end gap-2">
              <h2 className="text-4xl font-semibold text-gray-900">Crypto market prices</h2>
              <p className="text-base text-gray-500 pb-1">18,798 assets</p>
            </div>
            <p className="text-sm text-gray-500 mt-3 max-w-4xl leading-relaxed">
              The overall crypto market is growing this week. As of today, the total crypto market capitalization is 24.58 trillion, representing a 6.47% increase from last week.
            </p>
            <button className="text-blue-600 font-semibold mt-1 hover:underline">Read more</button>
          </div>
          <PriceTable data={cryptoAssets} searchQuery={searchQuery} />
          <CtaBanner />
          <div className="lg:hidden">
            <TopMoversCarousel />
            <NewOnCoinbaseCarousel />
          </div>
        </div>

        <aside className="hidden lg:block border-l border-gray-200 p-6 bg-gray-50">
          <NewOnCoinbaseCarousel compact />
        </aside>
      </div>
    </div>
  );
};

export default Explore;

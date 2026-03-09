import React, { useState } from 'react';
import { tabs } from '../data/cryptoData.js';
import CoinRow from '../components/crypto/CryptoRow.jsx';
import { Link } from 'react-router-dom';
import PillButton from '../components/common/PillButton';
// ─── Main Home component ─────────────────────────────────────────────────────
const Home = () => {
  const [activeTab, setActiveTab] = useState('Tradable');

  return (
    <>
      {/* ════════════════════════════════════════════
          SECTION 1 — HERO
      ════════════════════════════════════════════ */}
      <div className="flex flex-col-reverse md:flex-row-reverse items-center justify-between px-4 lg:px-12 py-16 max-w-7xl mx-auto">

        {/* Text + email input */}
        <div className="w-full md:w-1/2 pl-0 md:pl-12 mt-10 md:mt-0">
          <h1 className="text-5xl md:text-7xl font-bold text-gray-900 leading-tight mb-4 tracking-tight">
            The future of finance is here.
          </h1>
          <p className="text-xl text-gray-600 mb-8 font-medium">
            Trade crypto and more on a platform you can trust.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 w-full max-w-lg">
            <input
              type="email"
              placeholder="satoshi@nakamoto.com"
              className="flex-grow px-4 py-4 rounded-md border border-gray-300 focus:outline-none focus:border-[#0052FF] focus:ring-1 focus:ring-[#0052FF] text-lg"
            />
            <button className="bg-[#0052FF] text-white px-8 py-4 rounded-full font-bold hover:bg-blue-700 transition-colors whitespace-nowrap text-lg">
              Sign up
            </button>
          </div>
        </div>

        {/* Hero image */}
<div className="w-full md:w-1/2 flex flex-col items-center md:items-start gap-4">
  <div className="w-72 md:w-[450px] rounded-3xl overflow-hidden shadow-2xl">
    <img
      src="/images/Hero__4_.png"
      alt="Coinbase"
      className="w-full h-auto object-cover"
    />
  </div>
  <p
    className="text-xs text-center md:text-left"
    style={{ color: '#9ca3af', fontWeight: 400 }}
  >
    Stocks and prediction markets not available in your jurisdiction.
  </p>
</div> 
</div>


      {/* ════════════════════════════════════════════
          SECTION 2 — EXPLORE CRYPTO
      ════════════════════════════════════════════ */}
      <div className="w-full px-4 lg:px-12 py-16 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-12 items-center">

          {/* Left: text */}
          <div className="w-full lg:w-1/2 flex flex-col justify-center">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight mb-6 tracking-tight">
              Explore crypto like Bitcoin, Ethereum, and Dogecoin.
            </h2>
            <p className="text-lg text-gray-600 mb-8 max-w-md">
              Simply and securely buy, sell, and manage hundreds of cryptocurrencies.
            </p>
            <div>
              <Link  
                to="/explore"
                className="bg-black text-white px-6 py-3 rounded-full font-bold hover:bg-gray-800 transition-colors text-lg inline-block"
              >
                See more assets
              </Link>
            </div>
          </div>

          {/* Right: dark crypto card */}
          <div className="w-full lg:w-1/2">
            <div className="bg-[#0A0B0D] rounded-3xl overflow-hidden shadow-2xl">

              {/* Tab nav */}
              <div className="flex border-b border-white/10 px-4 pt-4">
                {Object.keys(tabs).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`px-4 py-2 text-sm font-semibold rounded-t-lg mr-1 transition-colors whitespace-nowrap ${
                      activeTab === tab
                        ? 'text-white border-b-2 border-[#0052FF]'
                        : 'text-gray-400 hover:text-gray-200'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              {/* Coin list */}
              <div className="px-4 py-2">
                {tabs[activeTab].map((coin) => (
                  <CoinRow key={coin.symbol} coin={coin} />
                ))}
              </div>

              {/* Footer */}
              <div className="px-6 py-4 border-t border-white/10">
                <Link to="/explore" className="text-[#4F8EF7] text-sm font-semibold hover:underline">
                  See more assets →
                </Link>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* ════════════════════════════════════════════
          SECTION 3 — ADVANCED TRADER
      ════════════════════════════════════════════ */}
      <section
        className="w-full bg-white py-20 px-6 lg:px-16 border-t border-gray-100"
      >
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12 lg:gap-20">

          {/* Left: Advanced Trade image */}
          <div className="w-full lg:w-1/2 flex justify-center items-center">
            <div
              className="w-full rounded-3xl shadow-2xl overflow-hidden"
              style={{ maxWidth: '540px' }}
            >
              <img
                src="/images/Advanced.png"
                alt="Advanced Trade Mobile UI"
                className="w-full h-auto object-cover"
                loading="lazy"
              />
            </div>
          </div>

          {/* Right: text */}
          <div className="w-full lg:w-1/2 flex flex-col justify-center">

            <h2
              className="text-4xl md:text-5xl lg:text-[3.4rem] text-gray-900 leading-[1.1] tracking-tight mb-6"
              style={{ fontWeight: 700 }}
            >
              Powerful tools, designed for the advanced trader.
            </h2>

            <p
              className="text-lg leading-relaxed mb-10 max-w-lg"
              style={{ fontWeight: 400, color: '#6b7280' }}
            >
              Powerful analytical tools with the safety and security of Coinbase
              deliver the ultimate trading experience. Tap into sophisticated
              charting capabilities, real-time order books, and deep liquidity
              across hundreds of markets.
            </p>

            {/* Black pill button with blue outline ring */}
            <div>
              <PillButton label="Start trading" onClick={() => window.open('https://www.coinbase.com/advanced-trade', '_blank')} variant="black" 
                />
            </div>
          </div>

        </div>
      </section>
      {/* ════════════════════════════════════════════
          SECTION 4 — COINBASE ONE
      ════════════════════════════════════════════ */}
      <section
        className="w-full bg-white py-20 px-6 lg:px-16 border-t border-gray-100"
      >
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12 lg:gap-20">

          {/* Left: text block */}
          <div className="w-full lg:w-1/2 flex flex-col justify-center">

            {/* Coinbase One badge */}
            <div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl mb-8 self-start"
              style={{ border: '1.5px solid #d1d5db', backgroundColor: 'transparent' }}
            >
              {/* Coinbase C logo in black */}
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="12" cy="12" r="12" fill="black"/>
                <path
                  d="M12 5.5C8.41 5.5 5.5 8.41 5.5 12C5.5 15.59 8.41 18.5 12 18.5C14.84 18.5 17.27 16.77 18.22 14.3H15.43C14.67 15.39 13.42 16.1 12 16.1C9.74 16.1 7.9 14.26 7.9 12C7.9 9.74 9.74 7.9 12 7.9C13.42 7.9 14.67 8.61 15.43 9.7H18.22C17.27 7.23 14.84 5.5 12 5.5Z"
                  fill="white"
                />
              </svg>
              <span
                className="text-sm tracking-widest uppercase"
                style={{ fontWeight: 600, color: '#6b7280', letterSpacing: '0.12em' }}
              >
                Coinbase One
              </span>
            </div>

            {/* Headline */}
            <h2
              className="text-4xl md:text-5xl lg:text-[3.4rem] text-gray-900 leading-[1.1] tracking-tight mb-6"
              style={{ fontWeight: 700 }}
            >
              Zero trading fees, more rewards.
            </h2>

            {/* Body */}
            <p
              className="text-lg leading-relaxed mb-10 max-w-lg"
              style={{ fontWeight: 400, color: '#6b7280' }}
            >
              Get more out of crypto with one membership: zero trading fees,
              boosted rewards, priority support and more.
            </p>

            {/* CTA button */}
            <div>
              <PillButton label="Claim free trial" onClick={() => window.open('https://www.coinbase.com/one', '_blank')} variant="black" />
            </div>
          </div>

          {/* Right: Coinbase One image */}
          <div className="w-full lg:w-1/2 flex justify-center items-center">
            <div
              className="w-full rounded-3xl shadow-sm overflow-hidden"
              style={{ maxWidth: '540px' }}
            >
              <img
                src="/images/zero_fees_us.png"
                alt="Zero trading fees"
                className="w-full h-auto object-cover"
                loading="lazy"
              />
            </div>
          </div>

        </div>
      </section>
      {/* ════════════════════════════════════════════
          SECTION 5 — BASE APP
      ════════════════════════════════════════════ */}
      <section
        className="w-full bg-white py-20 px-6 lg:px-16 border-t border-gray-100"
      >
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12 lg:gap-20">

          {/* Left: Base App image */}
          <div className="w-full lg:w-1/2 flex justify-center items-center">
            <div
              className="w-full rounded-3xl shadow-sm overflow-hidden"
              style={{ maxWidth: '540px' }}
            >
              <img
                src="/images/CB_LOLP__1_.png"
                alt="Base App screen"
                className="w-full h-auto object-cover"
                loading="lazy"
              />
            </div>
          </div>

          {/* Right: text block */}
          <div className="w-full lg:w-1/2 flex flex-col justify-center">

            {/* Base App badge */}
            <div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl mb-8 self-start"
              style={{ border: '1.5px solid #d1d5db', backgroundColor: 'transparent' }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="12" cy="12" r="12" fill="black"/>
                <path
                  d="M12 5.5C8.41 5.5 5.5 8.41 5.5 12C5.5 15.59 8.41 18.5 12 18.5C14.84 18.5 17.27 16.77 18.22 14.3H15.43C14.67 15.39 13.42 16.1 12 16.1C9.74 16.1 7.9 14.26 7.9 12C7.9 9.74 9.74 7.9 12 7.9C13.42 7.9 14.67 8.61 15.43 9.7H18.22C17.27 7.23 14.84 5.5 12 5.5Z"
                  fill="white"
                />
              </svg>
              <span
                className="text-sm tracking-widest uppercase"
                style={{ fontWeight: 400, color: '#6b7280', letterSpacing: '0.12em' }}
              >
                Base App
              </span>
            </div>

            {/* Headline */}
            <h2
              className="text-4xl md:text-5xl lg:text-[3.4rem] text-gray-900 leading-[1.1] tracking-tight mb-6"
              style={{ fontWeight: 700 }}
            >
              Countless ways to earn crypto with the Base App.
            </h2>

            {/* Body */}
            <p
              className="text-lg leading-relaxed mb-10 max-w-lg"
              style={{ fontWeight: 400, color: '#6b7280' }}
            >
              An everything app to trade, create, discover, and chat, all in one place.
            </p>

            {/* CTA button */}
            <div>
              <PillButton label="Learn more" to="/learn" variant="black" />
            </div>

          </div>
        </div>
      </section>
    {/* ════════════════════════════════════════════
          SECTION 6 — LEARN CRYPTO BASICS
      ════════════════════════════════════════════ */}
      <section
        className="w-full py-20 px-6 lg:px-16"
        style={{ backgroundColor: '#E8E8E8' }}
      >
        <div className="max-w-7xl mx-auto">

          {/* ── Top half: headline left, body+button right ── */}
          <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 mb-16">

            {/* Left: large headline */}
            <div className="w-full lg:w-1/2">
              <h2
                className="text-4xl md:text-5xl lg:text-[3.4rem] text-gray-900 leading-[1.15] tracking-tight"
                style={{ fontWeight: 700 }}
              >
                New to Crypto?<br />
                Learn some<br />
                crypto basics
              </h2>
            </div>

            {/* Right: body + button */}
            <div className="w-full lg:w-1/2 flex flex-col justify-center">
              <p
                className="text-lg leading-relaxed mb-8"
                style={{ fontWeight: 400, color: '#6b7280' }}
              >
                Beginner guides, practical tips, and market updates for
                first-timers, experienced investors, and everyone in between.
              </p>
              <div>
                <Link
                  to="/learn"
                  className="inline-flex items-center justify-center px-9 py-4 text-white text-lg bg-black rounded-full transition-transform duration-150 hover:scale-[1.03] active:scale-[0.97]"
                  style={{ fontWeight: 600 }}
                >
                  Read more
                </Link>
              </div>
            </div>
          </div>

          {/* ── Bottom half: three mini article cards ── */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

            {/* Card 1 — Black */}
            <div className="flex flex-col">
              <div
                className="w-full rounded-2xl mb-4 flex items-center justify-center overflow-hidden"
                style={{ height: '220px', backgroundColor: '#0A0B0D' }}
              >
                <img
                  src="/images/usdc_article.webp"
                  alt="Blue circle with money symbol"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              <Link
                to="/learn"
                className="text-gray-900 hover:underline mb-2 leading-snug"
                style={{ fontWeight: 700, fontSize: '1.4rem' }}
              >
                USDC: The digital dollar for the global crypto economy
              </Link>
              <p
                className="text-sm leading-relaxed"
                style={{ color: '#6b7280', fontWeight: 400 }}
              >
                Coinbase believes crypto will be part of the solution for
                creating an open financial system that's is both more efficient
                and more…
              </p>
            </div>

            {/* Card 2 — Coinbase Blue */}
            <div className="flex flex-col">
              <div
                className="w-full rounded-2xl mb-4 flex items-center justify-center overflow-hidden"
                style={{ height: '220px' }}
              >
                <img
                  src="/images/Replace_Bank.png"
                  alt="Phone with a bank showing in the background"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              <Link
                to="/learn"
                className="text-gray-900 hover:underline mb-2 leading-snug"
                style={{ fontWeight: 700, fontSize: '1.4rem' }}
              >
                Can crypto really replace your bank account?
              </Link>
              <p
                className="text-sm leading-relaxed"
                style={{ color: '#6b7280', fontWeight: 400 }}
              >
                If you're a big enough fan of crypto, you've probably heard the
                phrase "be your own bank" or the term "bankless"— the idea
                being that…
              </p>
            </div>

            {/* Card 3 — Slate gray */}
            <div className="flex flex-col">
              <div
                className="w-full rounded-2xl mb-4 flex items-center justify-center overflow-hidden"
                style={{ height: '220px' }}
              >
                <img
                  src="/images/Learn_Illustration_Ultimate_Guide_Bitcoin.png"
                  alt="Hand holding bitcoin"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              <Link
                to="/learn"
                className="text-gray-900 hover:underline mb-2 leading-snug"
                style={{ fontWeight: 700, fontSize: '1.4rem' }}
              >
                When is the best time to invest in crypto?
              </Link>
              <p
                className="text-sm leading-relaxed"
                style={{ color: '#6b7280', fontWeight: 400 }}
              >
                Cryptocurrencies like Bitcoin can experience daily (or even
                hourly) price volatility. As with any kind of investment,
                volatility may cause…
              </p>
            </div>

          </div>
        </div>
      </section>
    {/* ════════════════════════════════════════════
          SECTION 7 — TAKE CONTROL OF YOUR MONEY
      ════════════════════════════════════════════ */}
      <section
        className="w-full bg-white py-20 px-6 lg:px-16 border-t border-gray-100"
      >
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12 lg:gap-20">

          {/* Left: text + email input */}
          <div className="w-full lg:w-1/2 flex flex-col justify-center">

            {/* Headline */}
            <h2
              className="text-4xl md:text-5xl lg:text-[3.4rem] text-gray-900 leading-[1.1] tracking-tight mb-6"
              style={{ fontWeight: 700 }}
            >
              Take control<br />
              of your money
            </h2>

            {/* Body */}
            <p
              className="text-lg leading-relaxed mb-8"
              style={{ fontWeight: 500, color: '#111827' }}
            >
              Start your portfolio today and discover crypto.
            </p>

            {/* Email + Sign up row */}
            <div className="flex flex-col sm:flex-row gap-3 w-full max-w-lg">
              <input
                type="email"
                placeholder="satoshi@nakamoto.com"
                className="flex-grow px-4 py-4 rounded-lg text-gray-700 text-base focus:outline-none"
                style={{ border: '1.5px solid #d1d5db' }}
              />
                <Link
                  to="/signup?direct=true"
                  className="inline-flex items-center justify-center px-8 py-4 text-white text-base rounded-full whitespace-nowrap transition-transform duration-150 hover:scale-[1.03] active:scale-[0.97]"
                  style={{ backgroundColor: '#0052FF', fontWeight: 600 }}
                >
                  Sign up
                </Link>
            </div>
          </div>

          {/* Right: crypto logos circle */}
          <div className="w-full lg:w-1/2 flex justify-center items-center">
            <div
              className="w-full flex items-center justify-center"
              style={{ minHeight: '400px', maxWidth: '540px' }}
            >
              <img
                src="/images/image.png"
                alt="Coinbase Homepage Crypto Circle"
                className="w-full object-contain"
                loading="lazy"
              />
            </div>
          </div>

        </div>
        {/* Bottom disclaimer text */}
          <div className="max-w-4xl mx-auto mt-16 text-center">
            <p
              className="text-sm mb-6"
              style={{ color: '#6b7280', fontWeight: 400 }}
            >
              DEX trading is offered by Coinbase Bermuda Technologies Ltd.
            </p>
            <p
              className="text-sm"
              style={{ color: '#6b7280', fontWeight: 400 }}
            >
              Products and features may not be available in all regions. Information is for informational purposes only, and is not (i) an offer, or solicitation of an offer, to invest in, or to buy or sell, any interests or shares, or to participate in any investment or trading strategy or (ii) intended to provide accounting, legal, or tax advice, or investment recommendations. Trading cryptocurrency comes with risk.
            </p>
          </div>
      </section> 
    </>
  );
};

export default Home;  
   
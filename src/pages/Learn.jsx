// ── image imports ──────────────────────────────────────────────────────────
import dollarCostAvg from '../assets/learn/Dollar-Cost_avg.png';
import bitcoinGuide from '../assets/learn/Learn_Illustration_Ultimate_Guide_Bitcoin.webp';
import altCoin from '../assets/learn/Alt-Coin.png';
import ethereum from '../assets/learn/what-is-ethereum.png';
import defi from '../assets/learn/Learn_Illustration_What_is_DeFi.jpg';
import stablecoin from '../assets/learn/Learn_Illustration_What_is_a_stablecoin.jpg';
import cryptoSlang from '../assets/learn/Group_31612615.png';
import donateCrypto from '../assets/learn/Donating-Crypto.png';
import setupWallet from '../assets/learn/Video_02.png';
import cryptoRetirement from '../assets/learn/Crypto___Retirement_Op2-D.png';
import technicalAnalysis from '../assets/learn/Learn_Illustration_What_is_Technical_Analysis__1_.png';
import chartingIndicators from '../assets/learn/charting-indicators.png';
import advancedTrading from '../assets/learn/advance-trading.png';
import orderBook from '../assets/learn/order-book__1_.png';
import futuresArticle1 from '../assets/learn/Article_1_-_Visual_-_1.png';
import futuresArticle2 from '../assets/learn/Article_2_-_Visual_-_1.png';
import futuresArticle3 from '../assets/learn/Article_3_-_Visual_-_1.png';
import futuresArticle4 from '../assets/learn/Article_4_-_Visual_-_1.png';
import coinbaseWallet from '../assets/learn/How_to_Coinbase_Wallet_Op1-B.png';
import fundWallet from '../assets/learn/how_to_fund_coinbase_wallet.png';
import sendCrypto from '../assets/learn/Learn_Illustration_How_to_Send_Crypto.png';
import cryptoBasicsAnchor from '../assets/learn/3.png';
import tipsAnchor from '../assets/learn/4.png';
import advancedTradingAnchor from '../assets/learn/AdvancedTrading_ChartsIndicatorsCandlesEtc.png';
import futuresAnchor from '../assets/learn/futures_anchor.png';

// ── shared sub-components ──────────────────────────────────────────────────

/** Large featured article card (image + label + title + optional desc) */
const LargeCard = ({ img, imgAlt = '', label, title, desc, href = '#' }) => (
  <a href={href} className="group block rounded-2xl overflow-hidden border border-gray-100 hover:shadow-lg transition-shadow bg-white">
    <div className="aspect-video overflow-hidden">
      <img src={img} alt={imgAlt} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
    </div>
    <div className="p-5 flex flex-col gap-1.5">
      {label && <span className="text-xs font-semibold uppercase tracking-wide text-blue-600">{label}</span>}
      <h2 className="text-lg font-semibold text-gray-900 leading-snug">{title}</h2>
      {desc && <p className="text-sm text-gray-600 leading-relaxed">{desc}</p>}
    </div>
  </a>
);

/** Small card — image thumbnail + label + title */
const SmallCard = ({ img, imgAlt = '', label, title, href = '#' }) => (
  <a href={href} className="group flex flex-col rounded-2xl overflow-hidden border border-gray-100 hover:shadow-md transition-shadow bg-white">
    <div className="aspect-video overflow-hidden">
      <img src={img} alt={imgAlt} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
    </div>
    <div className="p-4 flex flex-col gap-1">
      {label && <span className="text-xs font-semibold uppercase tracking-wide text-blue-600">{label}</span>}
      <h3 className="text-sm font-semibold text-gray-900 leading-snug">{title}</h3>
    </div>
  </a>
);

/** Inline text-only card (popular articles) */
const TextCard = ({ label, title, href = '#' }) => (
  <a
    href={href}
    className="group flex flex-col gap-1 p-4 rounded-2xl border border-gray-100 hover:shadow-md transition-shadow bg-white"
  >
    {label && <span className="text-xs font-semibold uppercase tracking-wide text-blue-600">{label}</span>}
    <h3 className="text-sm font-semibold text-gray-900 group-hover:text-blue-600 transition-colors leading-snug">{title}</h3>
  </a>
);

/** "See more X" button */
const SeeMoreBtn = ({ label, href = '#' }) => (
  <div className="flex justify-center mt-8">
    <a
      href={href}
      className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-gray-300 text-sm font-semibold text-gray-800 hover:bg-gray-100 transition-colors"
    >
      {label}
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M4.60986 3.05001L9.55986 8.00001L4.60986 12.95L6.02986 14.36L12.3899 8.00001L6.02986 1.64001L4.60986 3.05001Z" fill="#6F8598" />
      </svg>
    </a>
  </div>
);

/** Section wrapper */
const Section = ({ id, children, gray = false }) => (
  <section id={id} className={`py-14 ${gray ? 'bg-gray-50' : 'bg-white'}`}>
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">{children}</div>
  </section>
);

/** Section header */
const SectionHeader = ({ title, subtitle }) => (
  <div className="mb-8">
    <h2 className="text-3xl font-bold text-gray-900">{title}</h2>
    {subtitle && <p className="mt-2 text-base text-gray-600 max-w-2xl">{subtitle}</p>}
  </div>
);

// ── word-cloud data ─────────────────────────────────────────────────────────
const wordCloudItems = [
  { label: 'Bitcoin', href: 'https://www.coinbase.com/learn/crypto-basics/what-is-bitcoin' },
  { label: 'Blockchain', href: 'https://www.coinbase.com/learn/crypto-basics/what-is-a-blockchain' },
  { label: 'Cardano', href: 'https://www.coinbase.com/learn/crypto-basics/what-is-cardano' },
  { label: 'Crypto wallet', href: 'https://www.coinbase.com/learn/crypto-basics/what-is-a-crypto-wallet' },
  { label: 'DeFi', href: 'https://www.coinbase.com/learn/crypto-basics/what-is-defi' },
  { label: 'Ethereum', href: 'https://www.coinbase.com/learn/crypto-basics/what-is-ethereum' },
  { label: 'Fork', href: 'https://www.coinbase.com/learn/crypto-basics/what-is-a-fork' },
  { label: 'Inflation', href: 'https://www.coinbase.com/learn/crypto-basics/what-is-inflation' },
  { label: 'Market cap', href: 'https://www.coinbase.com/learn/crypto-basics/what-is-market-cap' },
  { label: 'NFT', href: 'https://www.coinbase.com/learn/crypto-basics/what-are-nfts' },
  { label: 'Private key', href: 'https://www.coinbase.com/learn/crypto-basics/what-is-a-private-key' },
  { label: 'Protocol', href: 'https://www.coinbase.com/learn/crypto-basics/what-is-a-protocol' },
  { label: 'Smart contract', href: 'https://www.coinbase.com/learn/crypto-basics/what-is-a-smart-contract' },
  { label: 'Token', href: 'https://www.coinbase.com/learn/crypto-basics/what-is-a-token' },
  { label: 'Volatility', href: 'https://www.coinbase.com/learn/crypto-basics/what-is-volatility' },
];

// ── main page ───────────────────────────────────────────────────────────────
const Learn = () => {
  return (
    <div className="mt-16 font-sans">

      {/* ── 1. HERO ─────────────────────────────────────────────────────── */}
      <section className="bg-white py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 max-w-2xl">
            Crypto questions, answered
          </h1>
          <p className="mt-4 text-base text-gray-600 max-w-2xl">
            Beginner guides, practical tips, and market updates for first-timers, experienced investors, and everyone in between
          </p>
        </div>
      </section>

      {/* ── 2. FEATURED + POPULAR ───────────────────────────────────────── */}
      <section className="bg-white pb-14">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1fr] gap-8 items-start">

            {/* Left — Featured */}
            <div>
              <h2 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-4">Featured</h2>
              <LargeCard
                img={dollarCostAvg}
                imgAlt="Dollar cost averaging"
                label="Video Tutorial"
                title="When is the best time to invest in crypto?"
                desc="When prices are fluctuating, how do you know when to buy? Learn more about using dollar-cost averaging to weather price volatility."
                href="https://www.coinbase.com/learn/tips-and-tutorials/dollar-cost-averaging"
              />
            </div>

            {/* Right — Popular */}
            <div>
              <h2 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-4">Popular</h2>
              <div className="flex flex-col gap-3">
                {[
                  { label: "Beginner's Guide", title: 'What is cryptocurrency?', href: 'https://www.coinbase.com/learn/crypto-basics/what-is-cryptocurrency' },
                  { label: 'Getting started', title: 'How to earn crypto rewards', href: 'https://www.coinbase.com/learn/tips-and-tutorials/how-to-earn-crypto-rewards' },
                  { label: 'Getting Started', title: 'How to add crypto to your Coinbase Wallet', href: 'https://www.coinbase.com/learn/wallet/how-to-add-crypto-to-cb-wallet' },
                  { label: 'Your crypto', title: 'Tax forms, explained: A guide to U.S. tax forms and crypto reports', href: 'https://www.coinbase.com/learn/your-crypto/tax-documents-explained' },
                  { label: 'Getting Started', title: "Beginner's guide to dapps", href: 'https://www.coinbase.com/learn/wallet/guide-to-dapps' },
                  { label: 'Market Update', title: 'Everything you need to know about the first-ever U.S. Bitcoin ETF', href: 'https://www.coinbase.com/learn/crypto-basics/what-is-a-bitcoin-futures-etf' },
                ].map((item) => (
                  <TextCard key={item.title} {...item} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 3. CATEGORY NAV ─────────────────────────────────────────────── */}
      <section className="bg-gray-50 py-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {[
                { img: cryptoBasicsAnchor, title: 'Crypto basics', href: '#crypto-basics' },
                { img: tipsAnchor, title: 'Tips and tutorials', href: '#tips-and-tutorials' },
                { img: advancedTradingAnchor, title: 'Advanced trading', href: '#advanced-trading' },
                { img: futuresAnchor, title: 'Futures', href: '#futures' },
              ].map((cat) => (
                <a
                  key={cat.title}
                  href={cat.href}
                  className="flex flex-col items-center gap-3 p-4 rounded-2xl bg-white border border-gray-100 hover:shadow-md transition-shadow text-center group"
                >
                  <img src={cat.img} alt="" className="w-14 h-14 object-contain" />
                  <div>
                    <h3 className="text-sm font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">{cat.title}</h3>
                    <p className="text-xs text-blue-600 flex items-center justify-center gap-1 mt-0.5">
                      See more
                      <svg height="10" viewBox="8135 12432 15 15" width="10" xmlns="http://www.w3.org/2000/svg">
                        <path d="m8149.722 12439.356-7.366-7.356-7.356 7.356.993 1.002 5.643-5.642v11.821h1.406v-11.865l5.678 5.686z" fill="#0052ff" fillRule="evenodd" />
                      </svg>
                    </p>
                  </div>
                </a>
              ))}
            </div>
          </nav>
        </div>
      </section>

      {/* ── 4. CRYPTO BASICS ────────────────────────────────────────────── */}
      <Section id="crypto-basics">
        <SectionHeader
          title="Crypto basics"
          subtitle="New to crypto? Not for long — start with these guides and explainers"
        />
        {/* Two large cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
          <LargeCard
            img={bitcoinGuide}
            imgAlt="The Bitcoin logo, held up by a hand, to demonstrate secure peer-to-peer transactions."
            label="Beginner's Guide"
            title="What is Bitcoin?"
            desc="Bitcoin is the world's first widely adopted cryptocurrency — it allows for secure and seamless peer-to-peer transactions on the internet."
            href="https://www.coinbase.com/learn/crypto-basics/what-is-bitcoin"
          />
          <LargeCard
            img={altCoin}
            imgAlt="Altcoin tokens"
            label="Beginner's Guide"
            title="Guide to DeFi tokens and altcoins"
            desc="From Aave to Zcash, decide what to trade with our beginner's guide"
            href="https://www.coinbase.com/learn/crypto-basics/defi-tokens-and-altcoins"
          />
        </div>
        {/* Four smaller cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <SmallCard img={ethereum} imgAlt="What is Ethereum?" label="Beginner's guide" title="What is Ethereum?" href="https://www.coinbase.com/learn/crypto-basics/what-is-ethereum" />
          <SmallCard img={defi} imgAlt="A person's face, surrounded by icons representing decentralized finance apps" label="Key term" title="What is DeFi?" href="https://www.coinbase.com/learn/crypto-basics/what-is-defi" />
          <SmallCard img={stablecoin} imgAlt="What is a stablecoin?" label="Beginner's Guide" title="What is a stablecoin?" href="https://www.coinbase.com/learn/crypto-basics/what-is-a-stablecoin" />
          <SmallCard img={cryptoSlang} imgAlt="Coin" label="Glossary" title="Don't let FUD give you FOMO or you'll end up REKT — crypto slang, explained" href="https://www.coinbase.com/learn/tip-and-tutorials/crypto-slang-guide" />
        </div>
        <SeeMoreBtn label="See more crypto basics" href="https://www.coinbase.com/learn/crypto-basics" />
      </Section>

      {/* ── 5. WORD CLOUD ───────────────────────────────────────────────── */}
      <section className="bg-gray-50 py-14">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">What is...</h2>
          <div className="flex flex-wrap gap-3">
            {wordCloudItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="px-5 py-2.5 rounded-full border border-gray-200 bg-white text-sm font-semibold text-gray-800 hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-colors"
              >
                {item.label}
              </a>
            ))}
            <a
              href="https://www.coinbase.com/learn/crypto-glossary"
              className="px-5 py-2.5 rounded-full bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 transition-colors"
            >
              See more
            </a>
          </div>
        </div>
      </section>

      {/* ── 6. TIPS AND TUTORIALS ───────────────────────────────────────── */}
      <Section id="tips-and-tutorials">
        <SectionHeader
          title="Tips and tutorials"
          subtitle="Get practical, step-by-step answers to all things crypto"
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <LargeCard img={donateCrypto} label="Getting Started" title="How to donate crypto" href="https://www.coinbase.com/learn/crypto-basics/how-to-donate-crypto" />
          <LargeCard img={setupWallet} imgAlt="Mobile phone surrounded by Bitcoin logo and lock, with a play button overlaid" label="Video Tutorial" title="How to set up a crypto wallet" href="https://www.coinbase.com/learn/tips-and-tutorials/how-to-set-up-a-crypto-wallet" />
          <LargeCard img={dollarCostAvg} imgAlt="Dollar cost averaging" label="Video Tutorial" title="When is the best time to invest in crypto?" href="https://www.coinbase.com/learn/tips-and-tutorials/dollar-cost-averaging" />
          <LargeCard img={cryptoRetirement} label="Your crypto" title="How to invest in crypto via your retirement account" href="https://www.coinbase.com/learn/crypto-basics/crypto-retirement-account" />
        </div>
        <SeeMoreBtn label="See more tips and tutorials" href="https://www.coinbase.com/learn/tips-and-tutorials" />
      </Section>

      {/* ── 7. ADVANCED TRADING ─────────────────────────────────────────── */}
      <Section id="advanced-trading" gray>
        <SectionHeader
          title="Advanced trading"
          subtitle="Ready to advance? Learn the tools and terminology you need to take control of your trades."
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <LargeCard img={technicalAnalysis} imgAlt="Woman looks at a chart on her mobile phone" label="Key term" title="What is technical analysis?" href="https://www.coinbase.com/learn/crypto-basics/what-are-technical-analysis-and-fundamental-analysis" />
          <LargeCard img={chartingIndicators} label="Advanced Guide" title="How can I use crypto futures market data for spot trading?" href="https://www.coinbase.com/learn/advanced-trading/leveraging-futures-market-data" />
          <LargeCard img={advancedTrading} imgAlt="An illustration of a candlestick chart, shown on a green background" label="Advanced guide" title="How to read advanced trading charts" href="https://www.coinbase.com/learn/advanced-trading/reading-financial-charts" />
          <LargeCard img={orderBook} imgAlt="illustration of an order book and depth chart with a play button over it." label="Key term" title="What is an order book?" href="https://www.coinbase.com/learn/advanced-trading/what-is-an-order-book" />
        </div>
        <SeeMoreBtn label="See more advanced trading" href="https://www.coinbase.com/learn/advanced-trading" />
      </Section>

      {/* ── 8. FUTURES ──────────────────────────────────────────────────── */}
      <Section id="futures">
        <SectionHeader
          title="Futures"
          subtitle="New to futures trading? Get up to speed on the basics."
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <LargeCard img={futuresArticle1} title="Futures: Introductions and origins" href="https://www.coinbase.com/learn/futures/introductions-and-origins" />
          <LargeCard img={futuresArticle2} title="Futures fundamentals: Understanding the basics" href="https://www.coinbase.com/learn/futures/fundamentals-understanding-the-basics" />
          <LargeCard img={futuresArticle3} title="Opening, holding, and closing a position in the futures market" href="https://www.coinbase.com/learn/futures/opening-holding-closing-a-position-in-the-futures-market" />
          <LargeCard img={futuresArticle4} title="Trading strategies: Speculating, hedging, and spreading in the futures market" href="https://www.coinbase.com/learn/futures/trading-strategies" />
        </div>
        <SeeMoreBtn label="See more about futures" href="https://www.coinbase.com/learn/futures" />
      </Section>

      {/* ── 9. ALL THINGS WALLET ────────────────────────────────────────── */}
      <Section id="Wallet" gray>
        <SectionHeader
          title="All Things Wallet"
          subtitle="Earn yield, dive into crypto apps, control your holdings, and much more"
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <LargeCard
            img={coinbaseWallet}
            title="What's the difference between Coinbase and Coinbase Wallet?"
            desc="And how can a wallet help me access NFTs or DeFi? Your self-custody wallet questions, answered"
            href="https://www.coinbase.com/learn/crypto-basics/what-is-the-difference-between-coinbase-and-coinbase-wallet"
          />
          <LargeCard
            img={setupWallet}
            imgAlt="Mobile phone surrounded by Bitcoin logo and lock, with a play button overlaid"
            label="Video Tutorial"
            title="How to set up a crypto wallet"
            desc="Learn how to setup and get started with a crypto wallet."
            href="https://www.coinbase.com/learn/tips-and-tutorials/how-to-set-up-a-crypto-wallet"
          />
          <LargeCard
            img={fundWallet}
            label="Getting Started"
            title="How to add crypto to your Coinbase Wallet"
            desc="A quick guide on how to add crypto to your Coinbase self-custody wallet."
            href="https://www.coinbase.com/learn/wallet/how-to-add-crypto-to-cb-wallet"
          />
          <LargeCard
            img={sendCrypto}
            imgAlt="mobile device on blue background in the palm of a hand showing up notifications symbol and other pictograms"
            title="How to send or receive crypto using Coinbase Wallet"
            desc="Coinbase Wallet helps you unlock one of the most significant features of crypto: the ability to send or receive peer-to-peer transfers without any financial intermediaries."
            href="https://www.coinbase.com/learn/wallet/how-to-send-or-receive-crypto-using-cb-wallet"
          />
        </div>
        <SeeMoreBtn label="See more Wallet articles" href="https://www.coinbase.com/learn/wallet/" />
      </Section>

    </div>
  );
};

export default Learn;
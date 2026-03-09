import { useState } from 'react';

// ─── Fallback colored circle for coins without a logo ────────────────────────
function FallbackIcon({ symbol }) {
  const colors = {
    SYND: '#6366f1', CFG: '#f59e0b', SHDW: '#8b5cf6',
    HYPE: '#ec4899', LIGHTER: '#14b8a6', XPL: '#f97316', WAL: '#06b6d4',
  };
  return (
    <div
      className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold text-white shrink-0"
      style={{ backgroundColor: colors[symbol] || '#4b5563' }}
    >
      {symbol.slice(0, 2)}
    </div>
  );
}

// ─── Single coin row ─────────────────────────────────────────────────────────
function CoinRow({ coin }) {
  const [logoFailed, setLogoFailed] = useState(false);

  return (
    <div className="flex items-center justify-between py-3 border-b border-white/10 last:border-0 hover:bg-white/5 px-2 rounded-lg transition-colors cursor-pointer">
      <div className="flex items-center gap-3 min-w-0 flex-1">
        {coin.logo && !logoFailed
          ? <img src={coin.logo} alt={coin.symbol} className="w-9 h-9 rounded-full object-contain shrink-0" onError={() => setLogoFailed(true)} />
          : <FallbackIcon symbol={coin.symbol} />
        }
        <div className="min-w-0 flex-1">
          <p className="text-white font-semibold text-sm leading-none truncate">{coin.symbol}</p>
          <p className="text-gray-400 text-xs mt-0.5 truncate">{coin.name}</p>
        </div>
      </div>
      <div className="flex flex-col items-end gap-0.5 ml-3 min-w-0">
        <p className="text-white text-sm font-medium truncate">{coin.price}</p>
        <p className={`text-xs font-medium ${coin.up ? 'text-green-400' : 'text-red-400'} whitespace-nowrap`}>
          {coin.up ? '▲' : '▼'} {coin.change}
        </p>
      </div>
    </div>
  );
}
export default CoinRow;
import { useState } from 'react';

const SYMBOL_TO_ID = {
  btc: 'bitcoin',
  eth: 'ethereum',
  sui: 'sui',
  sol: 'solana',
  bnb: 'binancecoin',
  ada: 'cardano',
};

export default function CryptoPrice() {
  const [symbol, setSymbol] = useState('');
  const [price, setPrice] = useState(null);
  const [error, setError] = useState('');

  const fetchPrice = async () => {
    setError('');
    setPrice(null);

    const id = SYMBOL_TO_ID[symbol.toLowerCase()];
    if (!id) {
      setError('Coin không hỗ trợ');
      return;
    }

    try {
      const res = await fetch(
        `https://api.coingecko.com/api/v3/simple/price?ids=${id}&vs_currencies=usd`
      );
      const data = await res.json();
      setPrice(data[id].usd);
    } catch {
      setError('Không lấy được dữ liệu');
    }
  };

  return (
    <div style={{ marginTop: 24 }}>
      <input
        placeholder="BTC, ETH, SUI..."
        value={symbol}
        onChange={(e) => setSymbol(e.target.value)}
        style={{
          width: '100%',
          padding: 10,
          marginBottom: 12,
          borderRadius: 8,
          border: '1px solid #ccc',
        }}
      />

      <button
        onClick={fetchPrice}
        style={{
          width: '100%',
          padding: 10,
          borderRadius: 8,
          border: 'none',
          background: '#16a34a',
          color: 'white',
          fontWeight: 600,
          cursor: 'pointer',
        }}
      >
        Tra cứu giá
      </button>

      {price !== null && (
        <p style={{ marginTop: 16 }}>
          💰 Giá hiện tại: <b>${price}</b>
        </p>
      )}

      {error && (
        <p style={{ marginTop: 16, color: 'red' }}>
          ⚠️ {error}
        </p>
      )}
    </div>
  );
}

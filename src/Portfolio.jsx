import { useState } from 'react';
import PortfolioChart from './PortfolioChart';

const COINS = {
  BTC: 'bitcoin',
  ETH: 'ethereum',
  SUI: 'sui',
  SOL: 'solana',
  BNB: 'binancecoin',
};

export default function Portfolio() {
  const [symbol, setSymbol] = useState('BTC');
  const [amount, setAmount] = useState('');
  const [assets, setAssets] = useState([]);
  const [prices, setPrices] = useState({});

  const fetchPrices = async (ids) => {
    const res = await fetch(
      `https://api.coingecko.com/api/v3/simple/price?ids=${ids.join(
        ','
      )}&vs_currencies=usd`
    );
    return res.json();
  };

  const addAsset = async () => {
    if (!amount || amount <= 0) return;

    const id = COINS[symbol];
    const data = await fetchPrices([id]);

    setPrices((p) => ({ ...p, [symbol]: data[id].usd }));
    setAssets((a) => [...a, { symbol, amount: Number(amount) }]);
    setAmount('');
  };

  const removeAsset = (i) => {
    setAssets((a) => a.filter((_, idx) => idx !== i));
  };

  const logout = () => {
    setAssets([]);
    setPrices({});
  };

  const total = assets.reduce(
    (sum, a) => sum + a.amount * (prices[a.symbol] || 0),
    0
  );

  return (
    <>
      {/* Controls */}
      <div
        style={{
          display: 'flex',
          gap: 8,
          marginBottom: 16,
        }}
      >
        <select
          value={symbol}
          onChange={(e) => setSymbol(e.target.value)}
        >
          {Object.keys(COINS).map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>

        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />

        <button onClick={addAsset}>Add</button>

        <button
          onClick={logout}
          style={{
            marginLeft: 'auto',
            background: '#dc2626',
            color: 'white',
            border: 'none',
            padding: '6px 10px',
            borderRadius: 6,
            cursor: 'pointer',
          }}
        >
          Đăng xuất
        </button>
      </div>

      {/* Table */}
      <table
        width="100%"
        border="1"
        cellPadding="6"
        style={{ marginBottom: 16 }}
      >
        <thead>
          <tr>
            <th>Coin</th>
            <th>Amount</th>
            <th>Price ($)</th>
            <th>Value ($)</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {assets.map((a, i) => (
            <tr key={i}>
              <td>{a.symbol}</td>
              <td>{a.amount}</td>
              <td>{prices[a.symbol]}</td>
              <td>
                {(a.amount * (prices[a.symbol] || 0)).toFixed(2)}
              </td>
              <td>
                <button onClick={() => removeAsset(i)}>❌</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <h3>Tổng tài sản: ${total.toFixed(2)}</h3>

      {/* Chart */}
      <PortfolioChart assets={assets} prices={prices} />
    </>
  );
}

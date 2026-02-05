import { useEffect, useState } from 'react';
import { useSuiClient } from '@mysten/dapp-kit';

// mapping coinType → symbol + CoinGecko id
const COINS = {
  '0x2::sui::SUI': {
    symbol: 'SUI',
    coingecko: 'sui',
    decimals: 9,
  },
};

export default function WalletPortfolio({ address }) {
  const client = useSuiClient();
  const [assets, setAssets] = useState([]);
  const [prices, setPrices] = useState({});

  // 1️⃣ lấy balance từ Sui wallet
  useEffect(() => {
    const fetchBalances = async () => {
      const balances = await client.getAllBalances({
        owner: address,
      });

      const parsed = balances
        .filter((b) => COINS[b.coinType])
        .map((b) => {
          const info = COINS[b.coinType];
          return {
            symbol: info.symbol,
            amount:
              Number(b.totalBalance) /
              10 ** info.decimals,
          };
        });

      setAssets(parsed);
    };

    fetchBalances();
  }, [address, client]);

  // 2️⃣ lấy giá USD
  useEffect(() => {
    const fetchPrices = async () => {
      const ids = Object.values(COINS)
        .map((c) => c.coingecko)
        .join(',');

      const res = await fetch(
        `https://api.coingecko.com/api/v3/simple/price?ids=${ids}&vs_currencies=usd`
      );
      const data = await res.json();

      const mapped = {};
      Object.values(COINS).forEach((c) => {
        mapped[c.symbol] = data[c.coingecko]?.usd ?? 0;
      });

      setPrices(mapped);
    };

    fetchPrices();
  }, []);

  const total = assets.reduce(
    (s, a) => s + a.amount * (prices[a.symbol] || 0),
    0
  );

  return (
    <>
      <table width="100%" border="1" cellPadding="6">
        <thead>
          <tr>
            <th>Coin</th>
            <th>Amount</th>
            <th>Price ($)</th>
            <th>Value ($)</th>
          </tr>
        </thead>
        <tbody>
          {assets.map((a) => (
            <tr key={a.symbol}>
              <td>{a.symbol}</td>
              <td>{a.amount.toFixed(4)}</td>
              <td>{prices[a.symbol]}</td>
              <td>
                {(a.amount * prices[a.symbol]).toFixed(2)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <h3 style={{ marginTop: 16 }}>
        Tổng tài sản: ${total.toFixed(2)}
      </h3>
    </>
  );
}

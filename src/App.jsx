import {
  ConnectButton,
  useCurrentAccount,
  useDisconnectWallet,
} from '@mysten/dapp-kit';
import { useEffect, useState } from 'react';
import WalletPortfolio from './WalletPortfolio';

const STORAGE_KEY = 'last_sui_account';

export default function App() {
  const account = useCurrentAccount();
  const { mutate: disconnect } = useDisconnectWallet();
  const [savedAddress, setSavedAddress] = useState(null);

  // 🔹 Load account đã lưu
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) setSavedAddress(saved);
  }, []);

  // 🔹 Khi connect → lưu address
  useEffect(() => {
    if (account?.address) {
      localStorage.setItem(STORAGE_KEY, account.address);
      setSavedAddress(account.address);
    }
  }, [account]);

  // 🔹 Logout → xoá localStorage
  const logout = () => {
    localStorage.removeItem(STORAGE_KEY);
    setSavedAddress(null);
    disconnect();
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        background: '#0f172a',
        fontFamily: 'system-ui',
      }}
    >
      <div
        style={{
          background: 'white',
          padding: 32,
          borderRadius: 16,
          width: 620,
        }}
      >
        <h1>💼 Sui Wallet Manager</h1>

        {/* Chưa connect */}
        {!account && (
          <>
            <ConnectButton />

            {savedAddress && (
              <p style={{ marginTop: 12, color: '#555' }}>
                🔁 Tài khoản lần trước:
                <br />
                <b>{savedAddress}</b>
              </p>
            )}
          </>
        )}

        {/* Đã connect */}
        {account && (
          <>
            <p>
              👛 Address: <b>{account.address}</b>
            </p>

            <button
              onClick={logout}
              style={{
                marginBottom: 16,
                background: '#dc2626',
                color: 'white',
                border: 'none',
                padding: '8px 12px',
                borderRadius: 8,
                cursor: 'pointer',
              }}
            >
              Đăng xuất
            </button>

            <WalletPortfolio address={account.address} />
          </>
        )}
      </div>
    </div>
  );
}

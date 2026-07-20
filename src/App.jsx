import { useState, useMemo } from 'react'
import Navbar from './components/Navbar'
import CryptoList from './components/CryptoList'
import UserAssets from './components/UserAssets'
import './App.css'

function App() {
  // CryptoCurrency — backend modeline uygun (crypto_currencies tablosu)
  const [cryptos, setCryptos] = useState([
    { id: 1, name: 'Bitcoin', symbol: 'BTC', price: 62450.00 },
    { id: 2, name: 'Ethereum', symbol: 'ETH', price: 3120.00 },
    { id: 3, name: 'Solana', symbol: 'SOL', price: 145.80 },
  ])

  // UserAsset — backend modeline uygun (user_assets tablosu)
  const [userAssets, setUserAssets] = useState([
    { id: 1, cryptoId: 1, amount: 0.45 },
    { id: 2, cryptoId: 2, amount: 2.5 },
    { id: 3, cryptoId: 3, amount: 50 },
  ])

  // Dinamik toplam portföy değeri hesaplaması
  const portfolioValue = useMemo(() => {
    return userAssets.reduce((total, asset) => {
      const crypto = cryptos.find(c => c.id === asset.cryptoId)
      return total + (crypto ? crypto.price * asset.amount : 0)
    }, 0)
  }, [userAssets, cryptos])

  // Kripto ekleme
  const handleAddCrypto = (newCrypto) => {
    setCryptos(prev => [...prev, { ...newCrypto, id: Date.now() }])
  }

  const handleDeleteCrypto = (id) => {
    setCryptos(prev => prev.filter(c => c.id !== id))
    setUserAssets(prev => prev.filter(a => a.cryptoId !== id))
  }

  // Varlık ekleme / silme
  const handleAddAsset = (newAsset) => {
    setUserAssets(prev => [...prev, { ...newAsset, id: Date.now() }])
  }

  const handleDeleteAsset = (id) => {
    setUserAssets(prev => prev.filter(a => a.id !== id))
  }

  return (
    <div className="app">
      <Navbar />

      <main className="main">
        {/* Sol kolon — Genel bakış ve varlıklar */}
        <div className="col-primary">

          {/* Portföy özeti — dinamik */}
          <div className="summary-card">
            <div className="summary-item">
              <span className="summary-label">Portfolio Value</span>
              <span className="summary-value">
                ${portfolioValue.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </span>
              <span className="summary-sub">{userAssets.length} asset{userAssets.length !== 1 ? 's' : ''} held</span>
            </div>
            <div className="summary-item">
              <span className="summary-label">Tracked Cryptos</span>
              <span className="summary-value">{cryptos.length}</span>
              <span className="summary-sub">available to trade</span>
            </div>
          </div>

          {/* Kullanıcı Varlıkları — user_assets tablosu */}
          <UserAssets
            userAssets={userAssets}
            cryptos={cryptos}
            onAddAsset={handleAddAsset}
            onDeleteAsset={handleDeleteAsset}
          />
        </div>

        {/* Sağ kolon — Kripto listesi */}
        <aside className="col-secondary">
          <CryptoList
            cryptos={cryptos}
            onAddCrypto={handleAddCrypto}
            onDeleteCrypto={handleDeleteCrypto}
          />
        </aside>
      </main>

      <footer className="footer">
        <p>© 2026 UltraFinance · Aquatic Wolves</p>
      </footer>
    </div>
  )
}

export default App

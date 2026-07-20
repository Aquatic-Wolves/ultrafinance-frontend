import { useState } from 'react'

function CryptoList({ cryptos, onAddCrypto, onDeleteCrypto }) {
  const [showForm, setShowForm] = useState(false)
  const [name, setName] = useState('')
  const [symbol, setSymbol] = useState('')
  const [price, setPrice] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!name || !symbol || !price) return
    onAddCrypto({ name, symbol: symbol.toUpperCase(), price: parseFloat(price) })
    setName(''); setSymbol(''); setPrice('')
    setShowForm(false)
  }

  return (
    <div className="panel">
      <div className="panel-header">
        <div>
          <h2 className="panel-title">Crypto Currencies</h2>
          <p className="panel-desc">{cryptos.length} assets tracked</p>
        </div>
        <button className="btn-accent" onClick={() => setShowForm(!showForm)}>
          {showForm ? '✕' : '+ Add'}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="inline-form">
          <input type="text" placeholder="Name (e.g. Bitcoin)" value={name} onChange={e => setName(e.target.value)} required />
          <input type="text" placeholder="Symbol (e.g. BTC)" value={symbol} onChange={e => setSymbol(e.target.value)} required />
          <input type="number" step="0.01" placeholder="Price ($)" value={price} onChange={e => setPrice(e.target.value)} required />
          <button type="submit" className="btn-accent btn-sm">Save</button>
        </form>
      )}

      <div className="crypto-list">
        {cryptos.map(c => (
          <div key={c.id} className="crypto-item">
            <div className="crypto-info">
              <span className="crypto-symbol">{c.symbol}</span>
              <span className="crypto-name">{c.name}</span>
            </div>
            <div className="crypto-right">
              <span className="crypto-price">${c.price.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
              <button className="item-remove" onClick={() => onDeleteCrypto(c.id)} title="Remove">×</button>
            </div>
          </div>
        ))}
        {cryptos.length === 0 && (
          <p className="empty-msg">No cryptocurrencies tracked yet.</p>
        )}
      </div>
    </div>
  )
}

export default CryptoList

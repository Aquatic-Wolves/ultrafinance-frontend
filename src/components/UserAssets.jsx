import { useState, useMemo } from 'react'

function UserAssets({ userAssets, cryptos, onAddAsset, onDeleteAsset }) {
  const [showForm, setShowForm] = useState(false)
  const [cryptoId, setCryptoId] = useState('')
  const [amount, setAmount] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!cryptoId || !amount) return
    onAddAsset({ cryptoId: parseInt(cryptoId), amount: parseFloat(amount) })
    setCryptoId(''); setAmount('')
    setShowForm(false)
  }

  // Enrich asset data with crypto info for display
  const enrichedAssets = useMemo(() => {
    return userAssets.map(asset => {
      const crypto = cryptos.find(c => c.id === asset.cryptoId)
      return {
        ...asset,
        name: crypto?.name || 'Unknown',
        symbol: crypto?.symbol || '???',
        price: crypto?.price || 0,
        value: (crypto?.price || 0) * asset.amount,
      }
    })
  }, [userAssets, cryptos])

  const totalValue = enrichedAssets.reduce((s, a) => s + a.value, 0)

  return (
    <div className="panel">
      <div className="panel-header">
        <div>
          <h2 className="panel-title">My Assets</h2>
          <p className="panel-desc">{userAssets.length} holdings</p>
        </div>
        <button className="btn-accent" onClick={() => setShowForm(!showForm)}>
          {showForm ? '✕' : '+ Add Asset'}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="inline-form">
          <select value={cryptoId} onChange={e => setCryptoId(e.target.value)} required>
            <option value="">Select crypto...</option>
            {cryptos.map(c => (
              <option key={c.id} value={c.id}>{c.name} ({c.symbol})</option>
            ))}
          </select>
          <input type="number" step="any" placeholder="Amount" value={amount} onChange={e => setAmount(e.target.value)} required />
          <button type="submit" className="btn-accent btn-sm">Save</button>
        </form>
      )}

      {/* Allocation bar — dinamik */}
      {totalValue > 0 && (
        <div className="alloc-section">
          <div className="alloc-bar">
            {enrichedAssets.map((a, i) => {
              const pct = a.value / totalValue * 100
              const colors = ['var(--accent)', 'var(--indigo)', 'var(--cyan)', 'var(--amber)', 'var(--blue)']
              return (
                <div
                  key={a.id}
                  className="alloc-seg"
                  style={{ width: `${pct}%`, backgroundColor: colors[i % colors.length] }}
                  title={`${a.symbol}: ${pct.toFixed(1)}%`}
                ></div>
              )
            })}
          </div>
          <div className="alloc-labels">
            {enrichedAssets.map((a, i) => {
              const pct = a.value / totalValue * 100
              const colors = ['var(--accent)', 'var(--indigo)', 'var(--cyan)', 'var(--amber)', 'var(--blue)']
              return (
                <span key={a.id} className="alloc-label-item">
                  <span className="alloc-dot" style={{ backgroundColor: colors[i % colors.length] }}></span>
                  {a.symbol} {pct.toFixed(1)}%
                </span>
              )
            })}
          </div>
        </div>
      )}

      {/* Asset cards */}
      <div className="asset-grid">
        {enrichedAssets.map(a => (
          <div key={a.id} className="asset-card">
            <div className="asset-card-top">
              <span className="asset-sym-badge">{a.symbol}</span>
              <button className="item-remove" onClick={() => onDeleteAsset(a.id)} title="Remove">×</button>
            </div>
            <h4 className="asset-name">{a.name}</h4>
            <div className="asset-nums">
              <div>
                <span className="num-lbl">Amount</span>
                <span className="num-val">{a.amount} {a.symbol}</span>
              </div>
              <div className="text-end">
                <span className="num-lbl">Value</span>
                <span className="num-val">${a.value.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
              </div>
            </div>
            <div className="asset-price-row">
              <span className="asset-unit-price">@ ${a.price.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
            </div>
          </div>
        ))}
        {enrichedAssets.length === 0 && (
          <div className="empty-state">
            <p>No assets yet. Add your first holding above.</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default UserAssets

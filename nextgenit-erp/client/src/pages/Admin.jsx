import React, { useState } from 'react'

export default function Admin(){
  const [metrics, setMetrics] = useState(null)
  const [token, setToken] = useState('admintoken123')
  const [orderId, setOrderId] = useState('')
  const [via, setVia] = useState('email')
  const [to, setTo] = useState('')
  const [activeTab, setActiveTab] = useState('metrics')

  const load = async ()=>{
    const r = await fetch('/api/admin/metrics', { headers: { 'x-admin-token': token } })
    const j = await r.json(); setMetrics(j)
  }

  const resend = async ()=>{
    const r = await fetch('/api/admin/resend-invoice',{method:'POST',headers:{'Content-Type':'application/json','x-admin-token': token},body:JSON.stringify({ orderId, via, to })})
    const j = await r.json(); alert(JSON.stringify(j))
  }

  return (
    <section className='card form-card admin-dashboard'>
      <div className='section-title'>
        <div>
          <h2>⚙️ ERP Admin center</h2>
          <p className='meta-text'>System controls, operational metrics, invoice management and workflow configuration.</p>
        </div>
      </div>

      <div className='admin-tabs'>
        <button className={`tab-btn ${activeTab === 'metrics' ? 'active' : ''}`} onClick={()=>setActiveTab('metrics')}>📊 Metrics</button>
        <button className={`tab-btn ${activeTab === 'orders' ? 'active' : ''}`} onClick={()=>setActiveTab('orders')}>📦 Orders</button>
        <button className={`tab-btn ${activeTab === 'settings' ? 'active' : ''}`} onClick={()=>setActiveTab('settings')}>⚙️ Settings</button>
      </div>

      {activeTab === 'metrics' && (
        <>
          <div className='grid-2 content-split' style={{ marginBottom: 24 }}>
            <div className='panel'>
              <h3>📈 Fetch live metrics</h3>
              <p className='meta-text'>Load operational KPIs and business analytics.</p>
              <div className='form-grid'>
                <input className='input' value={token} onChange={e=>setToken(e.target.value)} placeholder='Admin token' />
                <button className='button button-primary' onClick={load}>Load Metrics</button>
              </div>
            </div>

            <div className='panel quick-stats'>
              <h3>Key performance indicators</h3>
              <div className='stat-box'>
                <span className='stat-label'>Total Revenue</span>
                <span className='stat-value'>INR {(metrics?.totalRevenue || 0) / 100}</span>
              </div>
              <div className='stat-box'>
                <span className='stat-label'>Active Orders</span>
                <span className='stat-value'>{metrics?.totalOrders || 0}</span>
              </div>
              <div className='stat-box'>
                <span className='stat-label'>Total Deals</span>
                <span className='stat-value'>{metrics?.deals?.totalDeals || 0}</span>
              </div>
              <div className='stat-box'>
                <span className='stat-label'>Inventory Value</span>
                <span className='stat-value'>INR {(metrics?.inventoryValue || 0) / 100}</span>
              </div>
            </div>
          </div>

          {metrics && (
            <div className='panel metrics-panel'>
              <div className='section-title'>
                <h3>Raw metrics data</h3>
                <span className='badge'>Updated</span>
              </div>
              <pre>{JSON.stringify(metrics, null, 2)}</pre>
            </div>
          )}
        </>
      )}

      {activeTab === 'orders' && (
        <div className='panel'>
          <div className='section-title'>
            <h3>📨 Resend invoice</h3>
            <span className='badge'>Admin only</span>
          </div>
          <p className='meta-text'>Resend order invoices via email or WhatsApp to customer.</p>
          <div className='form-grid'>
            <input className='input' placeholder='Order ID' value={orderId} onChange={e=>setOrderId(e.target.value)} />
            <select className='select' value={via} onChange={e=>setVia(e.target.value)}>
              <option value='email'>📧 Email</option>
              <option value='whatsapp'>💬 WhatsApp</option>
            </select>
            <input className='input' placeholder='Destination email or phone' value={to} onChange={e=>setTo(e.target.value)} />
            <button className='button button-secondary' onClick={resend}>Resend Invoice</button>
          </div>
          <div className='info-box' style={{ marginTop: 20 }}>
            <p><strong>Supported channels:</strong></p>
            <ul style={{ margin: 0, paddingLeft: 20 }}>
              <li>Email - Sends formatted PDF invoice</li>
              <li>WhatsApp - Sends invoice link and summary</li>
            </ul>
          </div>
        </div>
      )}

      {activeTab === 'settings' && (
        <div className='grid-2 content-split'>
          <div className='panel'>
            <h3>🔧 System configuration</h3>
            <div className='form-grid'>
              <label>
                <strong>Timezone</strong>
                <select className='select'>
                  <option>IST (Indian Standard Time)</option>
                  <option>UTC</option>
                  <option>EST</option>
                </select>
              </label>
              <label>
                <strong>Currency</strong>
                <select className='select'>
                  <option>INR (₹)</option>
                  <option>USD ($)</option>
                  <option>EUR (€)</option>
                </select>
              </label>
              <button className='button button-secondary'>Update Settings</button>
            </div>
          </div>

          <div className='panel'>
            <h3>🔐 Security</h3>
            <div className='form-grid'>
              <div className='security-item'>
                <span>Two-factor authentication</span>
                <button className='button button-secondary' style={{ padding: '8px 12px' }}>Enable</button>
              </div>
              <div className='security-item'>
                <span>API token rotation</span>
                <button className='button button-secondary' style={{ padding: '8px 12px' }}>Rotate</button>
              </div>
              <div className='security-item'>
                <span>Audit logs</span>
                <button className='button button-secondary' style={{ padding: '8px 12px' }}>View</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

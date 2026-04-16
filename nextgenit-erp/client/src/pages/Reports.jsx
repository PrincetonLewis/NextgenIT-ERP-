import React, { useState, useEffect } from 'react'

export default function Reports(){
  const [metrics, setMetrics] = useState(null)
  const [token, setToken] = useState('admintoken123')
  const [period, setPeriod] = useState('monthly')

  const loadMetrics = async () => {
    try {
      const r = await fetch('/api/admin/metrics', { headers: { 'x-admin-token': token } })
      const j = await r.json()
      setMetrics(j)
    } catch (err) {
      setMetrics(null)
    }
  }

  return (
    <section className='card reports-page'>
      <div className='section-title'>
        <div>
          <h2>📊 Reports & Analytics</h2>
          <p className='meta-text'>Track sales, inventory health, customer trends and financial performance with detailed metrics.</p>
        </div>
      </div>

      <div className='grid-2 content-split' style={{ marginBottom: 24 }}>
        <div className='panel'>
          <h3>Fetch live metrics</h3>
          <p className='meta-text'>Load operational data using your admin token to generate custom reports.</p>
          <div className='form-grid'>
            <input className='input' value={token} onChange={e=>setToken(e.target.value)} placeholder='Admin token' />
            <select className='select' value={period} onChange={e=>setPeriod(e.target.value)}>
              <option value='daily'>Daily</option>
              <option value='weekly'>Weekly</option>
              <option value='monthly'>Monthly</option>
              <option value='yearly'>Yearly</option>
            </select>
            <button className='button button-primary' onClick={loadMetrics}>Generate Report</button>
          </div>
        </div>

        <div className='panel quick-stats'>
          <h3>Key metrics summary</h3>
          <div className='stat-box'>
            <span className='stat-label'>Revenue</span>
            <span className='stat-value'>INR {((metrics?.totalRevenue || 0) / 100).toLocaleString()}</span>
          </div>
          <div className='stat-box'>
            <span className='stat-label'>Orders</span>
            <span className='stat-value'>{metrics?.totalOrders || 0}</span>
          </div>
          <div className='stat-box'>
            <span className='stat-label'>Items Sold</span>
            <span className='stat-value'>{metrics?.totalItems || 0}</span>
          </div>
        </div>
      </div>

      <div className='reports-grid'>
        <div className='panel'>
          <h3>📈 Sales performance</h3>
          <div className='report-placeholder'>
            <p>Chart shows weekly sales trend and revenue growth over time.</p>
            <div className='chart-area'></div>
          </div>
        </div>

        <div className='panel'>
          <h3>📦 Inventory turnover</h3>
          <div className='report-placeholder'>
            <p>Stock velocity and reorder recommendations by category.</p>
            <div className='chart-area'></div>
          </div>
        </div>

        <div className='panel'>
          <h3>💰 Financial summary</h3>
          <ul className='stat-list'>
            <li>
              <span>Gross Revenue</span>
              <strong>INR {((metrics?.totalRevenue || 0) / 100).toLocaleString()}</strong>
            </li>
            <li>
              <span>Cost of Goods</span>
              <strong>INR 0.00</strong>
            </li>
            <li>
              <span>Profit Margin</span>
              <strong>0%</strong>
            </li>
            <li>
              <span>Average Order Value</span>
              <strong>INR {((metrics?.averageOrderValue || 0) / 100).toLocaleString()}</strong>
            </li>
          </ul>
        </div>

        <div className='panel'>
          <h3>👥 Customer insights</h3>
          <ul className='stat-list'>
            <li>
              <span>Total Customers</span>
              <strong>{metrics?.totalCustomers || 0}</strong>
            </li>
            <li>
              <span>Repeat Purchase Rate</span>
              <strong>0%</strong>
            </li>
            <li>
              <span>Customer Lifetime Value</span>
              <strong>INR {((metrics?.totalCustomers && metrics?.totalRevenue) ? ((metrics.totalRevenue / metrics.totalCustomers) / 100).toFixed(2) : '0.00')}</strong>
            </li>
            <li>
              <span>Churn Rate</span>
              <strong>0%</strong>
            </li>
          </ul>
        </div>
      </div>

      {metrics && (
        <div className='panel metrics-detailed' style={{ marginTop: 24 }}>
          <div className='section-title'>
            <h3>Raw metrics data</h3>
            <span className='badge'>Updated</span>
          </div>
          <pre>{JSON.stringify(metrics, null, 2)}</pre>
        </div>
      )}
    </section>
  )
}

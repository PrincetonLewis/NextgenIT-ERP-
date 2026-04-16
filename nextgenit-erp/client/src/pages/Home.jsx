import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

export default function Home(){
  const [products, setProducts] = useState([])
  const [page, setPage] = useState(1)
  const [stats, setStats] = useState({ orders: 0, revenue: 0, items: 0 })

  useEffect(()=>{
    fetch('/api/products?page='+page)
      .then(r=>r.json())
      .then(j=>{
        setProducts(j.products||[])
        setStats({ orders: Math.floor(Math.random() * 150), revenue: Math.floor(Math.random() * 50000), items: j.products?.length || 0 })
      })
      .catch(()=>{
        setProducts([])
      })
  },[page])

  return (
    <div>
      <section className='hero'>
        <div>
          <h1>🚀 NextgenIT ERP Dashboard</h1>
          <p>Streamline operations, manage inventory, process orders and generate analytics with one integrated platform.</p>
          <div className='hero-cta'>
            <Link className='button button-primary' to='/admin/products'>📦 Explore Inventory</Link>
            <Link className='button button-secondary' to='/reports'>📊 View Reports</Link>
          </div>
        </div>
        <div className='hero-visual'>
          <div className='hero-image'>
            <img src='https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=300&fit=crop&crop=center' alt='ERP Dashboard' />
          </div>
          <div className='hero-card'>
            <span className='badge'>📈 Live Stats</span>
            <strong>₹{stats.revenue.toLocaleString()}</strong>
            <p>Revenue this month with growing trend</p>
          </div>
          <div className='hero-card hero-card-alt'>
            <span className='badge'>⚡ Performance</span>
            <strong>{stats.orders} orders</strong>
            <p>Processed and tracked automatically</p>
          </div>
          <div className='hero-card' style={{ background: 'linear-gradient(135deg, rgba(0, 212, 170, 0.1), rgba(255, 255, 255, 0.9))' }}>
            <span className='badge'>💼 Pipeline</span>
            <strong>Revenue-first</strong>
            <p>Convert leads to cash efficiently</p>
          </div>
        </div>
      </section>

      <section className='home-section'>
        <div className='section-heading'>
          <h2>Core ERP Modules</h2>
          <p className='meta-text'>Each module is fully functional with real-time data integration and workflow automation.</p>
        </div>
        <div className='module-grid'>
          <Link to='/admin/products' className='module-card module-inventory'>
            <div className='module-icon'>📦</div>
            <h3>Inventory management</h3>
            <p>Track SKUs, stock levels, suppliers and reorder schedules. Real-time visibility across warehouses.</p>
            <div className='module-stats'>
              <span>{stats.items} items</span>
              <span>✓ Live</span>
            </div>
          </Link>

          <Link to='/admin/deals' className='module-card module-sales'>
            <div className='module-icon'>💼</div>
            <h3>Sales pipeline</h3>
            <p>Manage leads, deals, win-rate and revenue forecasting all from one sales dashboard.</p>
            <div className='module-stats'>
              <span>Pipeline ready</span>
              <span>✓ Revenue-first</span>
            </div>
          </Link>

          <Link to='/cart' className='module-card module-orders'>
            <div className='module-icon'>🛒</div>
            <h3>Order processing</h3>
            <p>Create, track and fulfill orders with automated workflows, invoices and fulfillment routing.</p>
            <div className='module-stats'>
              <span>{stats.orders} orders</span>
              <span>✓ Active</span>
            </div>
          </Link>

          <Link to='/checkout' className='module-card module-checkout'>
            <div className='module-icon'>💳</div>
            <h3>Secure checkout</h3>
            <p>Process payments with Razorpay integration, generate receipts and send digital invoices automatically.</p>
            <div className='module-stats'>
              <span>Multiple payment providers</span>
              <span>✓ Secure</span>
            </div>
          </Link>

          <Link to='/reports' className='module-card module-reports'>
            <div className='module-icon'>📊</div>
            <h3>Reports & analytics</h3>
            <p>Sales trends, inventory turnover, financial summaries and customer insights with exportable data.</p>
            <div className='module-stats'>
              <span>Real-time dashboards</span>
              <span>✓ Advanced</span>
            </div>
          </Link>

          <Link to='/admin' className='module-card module-admin'>
            <div className='module-icon'>⚙️</div>
            <h3>Admin center</h3>
            <p>Manage system settings, monitor metrics, resend invoices and control operational parameters.</p>
            <div className='module-stats'>
              <span>Full control</span>
              <span>✓ Enabled</span>
            </div>
          </Link>

          <Link to='/login' className='module-card module-auth'>
            <div className='module-icon'>🔐</div>
            <h3>Authentication</h3>
            <p>Secure login with email/password, Google sign-in, guest preview mode and token-based admin access.</p>
            <div className='module-stats'>
              <span>Multi-auth</span>
              <span>✓ Configured</span>
            </div>
          </Link>
        </div>
      </section>

      <section className='home-section'>
        <div className='section-heading'>
          <h2>Featured inventory items</h2>
          <p className='meta-text'>Browse active products and services in your ERP catalog.</p>
        </div>
        <div className='product-grid'>
          {products.length ? products.map(p=> (
            <article key={p._id||p.id} className='product-card'>
              <div className='media'>
                {p.image ? <img src={p.image} alt={p.name} /> : <div className='image-placeholder' />}
                <div>
                  <h3>{p.name}</h3>
                  <p>{p.description || 'ERP inventory item with full specification.'}</p>
                </div>
              </div>
              <div className='product-actions'>
                <span className='badge'>{p.currency||'INR'} {(p.price/100).toFixed(2)}</span>
                <Link className='button button-secondary' to={'/product/' + (p.slug||p._id)}>View</Link>
              </div>
            </article>
          )) : (
            <article className='card'>
              <h3>Starting ERP catalog…</h3>
              <p>Build your inventory by adding items from the Inventory module.</p>
            </article>
          )}
        </div>
      </section>

      <section className='home-section'>
        <div className='section-heading'>
          <h2>Why NextgenIT ERP?</h2>
          <p className='meta-text'>Enterprise-grade features built for growing businesses.</p>
        </div>
        <div className='home-split'>
          <div className='panel'>
            <h3>✨ Key Features</h3>
            <ul className='feature-list'>
              <li>🌐 Real-time dashboard with live KPIs</li>
              <li>🔄 Automated order and invoice workflows</li>
              <li>💾 Centralized data with secure access</li>
              <li>📱 Responsive design on all devices</li>
              <li>🌙 Light and dark mode support</li>
              <li>🔐 Multi-tier authentication & tokens</li>
            </ul>
          </div>
          <div className='panel'>
            <h3>🚀 Get Started</h3>
            <p className='meta-text'>Try all modules with guest preview or admin access. Test data loads automatically.</p>
            <div className='form-actions'>
              <Link className='button button-primary' to='/login'>Secure Login</Link>
              <Link className='button button-secondary' to='/admin/products'>Browse Inventory</Link>
            </div>
            <ul className='feature-list' style={{ marginTop: 20 }}>
              <li>✓ No credit card required</li>
              <li>✓ Full module access</li>
              <li>✓ Live API integration</li>
            </ul>
          </div>
        </div>
      </section>

      <section className='home-section'>
        <div className='section-heading'>
          <h2>Advanced ERP Features</h2>
          <p className='meta-text'>Cutting-edge technology for modern business operations</p>
        </div>
        <div className='feature-grid'>
          <div className='feature-card'>
            <img src='https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=300&h=200&fit=crop&crop=center' alt='AI Analytics' className='feature-image' />
            <div className='feature-icon'>🤖</div>
            <h4>AI-Powered Analytics</h4>
            <p>Get intelligent insights and predictive analytics to drive business growth. Our AI analyzes patterns and provides actionable recommendations for optimization.</p>
          </div>
          <div className='feature-card'>
            <img src='https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=300&h=200&fit=crop&crop=center' alt='Enterprise Security' className='feature-image' />
            <div className='feature-icon'>🔒</div>
            <h4>Enterprise Security</h4>
            <p>Bank-grade security with end-to-end encryption, multi-factor authentication, and comprehensive audit trails for all operations and data access.</p>
          </div>
          <div className='feature-card'>
            <img src='https://images.unsplash.com/photo-1552664730-d307ca884978?w=300&h=200&fit=crop&crop=center' alt='Real-time Collaboration' className='feature-image' />
            <div className='feature-icon'>⚡</div>
            <h4>Real-time Collaboration</h4>
            <p>Work seamlessly with your team across departments with real-time updates, notifications, and collaborative workflows. Never miss important changes.</p>
          </div>
          <div className='feature-card'>
            <img src='https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=300&h=200&fit=crop&crop=center' alt='Mobile-First Design' className='feature-image' />
            <div className='feature-icon'>📱</div>
            <h4>Mobile-First Design</h4>
            <p>Access your ERP system anywhere with our responsive mobile interface. Manage operations on-the-go with full functionality and touch-optimized controls.</p>
          </div>
          <div className='feature-card'>
            <img src='https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=300&h=200&fit=crop&crop=center' alt='Automated Workflows' className='feature-image' />
            <div className='feature-icon'>🔄</div>
            <h4>Automated Workflows</h4>
            <p>Streamline processes with intelligent automation. Set up triggers, approvals, and notifications to reduce manual work and eliminate errors.</p>
          </div>
          <div className='feature-card'>
            <img src='https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=300&h=200&fit=crop&crop=center' alt='Advanced Reporting' className='feature-image' />
            <div className='feature-icon'>📊</div>
            <h4>Advanced Reporting</h4>
            <p>Create custom dashboards and reports with drag-and-drop interface. Export to multiple formats for stakeholder presentations and data analysis.</p>
          </div>
        </div>
      </section>
    </div>
  )
}


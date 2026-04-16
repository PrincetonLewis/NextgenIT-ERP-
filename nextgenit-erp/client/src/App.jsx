import React, { useEffect, useState } from 'react'
import { Outlet, Link } from 'react-router-dom'
export default function App(){
  const [theme, setTheme] = useState(localStorage.getItem('erp-theme') || 'light')

  useEffect(()=>{
    document.body.classList.toggle('theme-dark', theme === 'dark')
    localStorage.setItem('erp-theme', theme)
  }, [theme])

  return (
    <div className='app-shell'>
      <header className='site-header'>
        <div className='brand-container'>
          <div className='brand'>NextgenIT ERP</div>
          <p className='brand-subtitle'>Modern enterprise resource planning with inventory, sales, orders, and analytics.</p>
        </div>
        <div className='site-actions'>
          <button className='button button-toggle' onClick={()=>setTheme(theme === 'light' ? 'dark' : 'light')}>
            {theme === 'light' ? 'Dark Mode' : 'Light Mode'}
          </button>
          <nav className='site-nav'>
            <Link to='/'>Dashboard</Link>
            <Link to='/admin/products'>Inventory</Link>
            <Link to='/admin/deals'>Sales</Link>
            <Link to='/cart'>Orders</Link>
            <Link to='/checkout'>Checkout</Link>
            <Link to='/reports'>Reports</Link>
            <Link to='/login'>Login</Link>
            <Link to='/admin'>Admin</Link>
          </nav>
        </div>
      </header>
      <main className='page-content'>
        <Outlet />
      </main>
      <footer className='footer'>
        NextgenIT ERP — streamlined enterprise workflows with powerful inventory, sales, and analytics.
      </footer>
    </div>
  )
}

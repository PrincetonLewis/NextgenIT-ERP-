import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
export default function Cart(){
  const [items,setItems] = useState([])
  const [cartId,setCartId] = useState('')
  const [tip, setTip] = useState(0)
  
  useEffect(()=>{
    const cid = localStorage.getItem('cartId')
    if(!cid) return
    setCartId(cid)
    fetch('/api/cart/' + cid).then(r=>r.json()).then(j=>{
      setItems(j.items || [])
    }).catch(()=>{})
  },[])
  
  const subtotal = items.reduce((sum, it) => sum + ((it.product?.price || 0) * (it.qty || 1)), 0)
  const tax = Math.round(subtotal * 0.05 / 100 * 100) / 100
  const total = subtotal + tax + (tip * 100)
  
  return (
    <section className='card'>
      <div className='section-title'>
        <div>
          <h2>🛒 Your ERP order cart</h2>
          <p className='meta-text'>Review items, update quantities and prepare for secure checkout processing.</p>
        </div>
        <span className='badge'>📦 {items.length} items</span>
      </div>
      
      {cartId ? (
        <div className='cart-grid'>
          <div className='panel cart-items'>
            <h3>📋 Ordered items ({items.length})</h3>
            {items.length ? (
              <ul className='list-group'>
                {items.map(it=> (
                  <li key={it.id} className='list-item cart-line'>
                    <div>
                      <strong>{it.product?.name || 'Unknown item'}</strong>
                      <p className='meta-text'>Stock status: {it.product?.stock > 0 ? '✓ In stock' : '⚠ Limited'}</p>
                      <span className='badge'>Qty: {it.qty}</span>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <strong>INR {((it.product?.price || 0) * (it.qty || 1) / 100).toFixed(2)}</strong>
                      <p className='meta-text'>Unit: INR {((it.product?.price || 0) / 100).toFixed(2)}</p>
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <p className='meta-text'>No items in cart</p>
            )}
          </div>
          
          <div className='panel summary-panel'>
            <h3>💰 Order summary</h3>
            <div className='summary-row'>
              <span>Subtotal</span>
              <strong>INR {(subtotal/100).toFixed(2)}</strong>
            </div>
            <div className='summary-row'>
              <span>Tax (5%)</span>
              <strong>INR {(tax/100).toFixed(2)}</strong>
            </div>
            <div className='summary-row'>
              <label style={{ display: 'flex', gap: 8 }}>
                <span>Add tip</span>
                <input type='number' value={tip} onChange={e=>setTip(parseFloat(e.target.value)||0)} placeholder='0' style={{ maxWidth: 80 }} />
              </label>
            </div>
            <div style={{ borderTop: '2px solid var(--border)', margin: '16px 0', paddingTop: 16 }} />
            <div className='summary-row' style={{ fontSize: '1.1rem' }}>
              <span>Total amount</span>
              <strong>INR {((subtotal + tax + tip*100)/100).toFixed(2)}</strong>
            </div>
            
            <Link className='button button-primary button-block' to='/checkout' style={{ marginTop: 20 }}>
              Proceed to checkout
            </Link>
            <button 
              className='button button-secondary button-block'
              onClick={()=>{ 
                setItems([]); 
                localStorage.removeItem('cartId') 
              }}
              style={{ marginTop: 8 }}
            >
              Clear cart
            </button>
            
            <p className='meta-text' style={{ marginTop: 18, fontSize: '0.85rem' }}>
              🔒 Secure checkout with Razorpay<br/>
              Cart ID: {cartId}
            </p>
          </div>
        </div>
      ) : (
        <div className='panel' style={{ textAlign: 'center', padding: '40px 20px' }}>
          <div style={{ fontSize: '3rem', marginBottom: 16 }}>📭</div>
          <h3>Empty cart</h3>
          <p className='meta-text'>Add inventory items from your ERP catalog to initiate procurement workflow.</p>
          <Link to='/admin/products' className='button button-primary' style={{ marginTop: 16 }}>
            Browse inventory
          </Link>
        </div>
      )}
      
      <div className='info-box' style={{ marginTop: 24 }}>
        <h4>📋 ERP cart information</h4>
        <ul style={{ margin: 0, paddingLeft: 20 }}>
          <li>Real-time inventory tracking and stock status</li>
          <li>Automatic invoice generation upon checkout</li>
          <li>Tax calculations based on item classification</li>
          <li>Secure payment processing with Razorpay</li>
        </ul>
      </div>
    </section>
  )
}

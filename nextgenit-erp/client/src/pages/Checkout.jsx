import React, { useState, useEffect } from 'react'
export default function Checkout(){
  const [email,setEmail] = useState('')
  const [cartId,setCartId] = useState('')
  const [items,setItems] = useState([])
  const [result,setResult] = useState(null)
  const [total,setTotal] = useState(0)
  const [paymentMethod, setPaymentMethod] = useState('razorpay')
  const [processing, setProcessing] = useState(false)

  useEffect(()=>{
    const cid = localStorage.getItem('cartId')
    if(!cid) return
    setCartId(cid)
    fetch('/api/cart/' + cid).then(r=>r.json()).then(j=>{
      const its = j.items || []
      setItems(its)
      const t = its.reduce((s,it)=> s + ((it.product?.price||0) * (it.qty||1)), 0)
      setTotal(t)
    }).catch(()=>{})
  },[])

  const submit = async ()=>{
    const r = await fetch('/api/checkout/create',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({ cartId, email })})
    const j = await r.json(); setResult(j)
  }

  const payWithRazor = async ()=>{
    if(!cartId) return alert('Cart not available')
    setProcessing(true)
    const r = await fetch('/api/razorpay/create-order',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({ amount: total, currency: 'INR' })})
    const j = await r.json()
    const order = j.order
    const key_id = j.key_id || null
    if(!order){
      alert('Failed to create order')
      setProcessing(false)
      return
    }
    if(!key_id){
      alert('Razorpay not configured on server — creating invoice fallback')
      await submit()
      setProcessing(false)
      return
    }
    if(!window.Razorpay){
      await new Promise((resolve, reject)=>{
        const s = document.createElement('script')
        s.src = 'https://checkout.razorpay.com/v1/checkout.js'
        s.onload = resolve; s.onerror = reject; document.head.appendChild(s)
      }).catch(()=>{ alert('Failed to load Razorpay script'); setProcessing(false); return })
    }
    const options = {
      key: key_id,
      amount: order.amount,
      currency: order.currency,
      name: 'ERP WEBSITE',
      description: 'ERP order payment',
      order_id: order.id,
      handler: async function (resp){
        const body = { cartId, email, payment: { provider: 'razorpay', provider_payment_id: resp.razorpay_payment_id, provider_order_id: resp.razorpay_order_id, status: 'success' } }
        const r2 = await fetch('/api/checkout/create',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)})
        const j2 = await r2.json(); setResult(j2); setProcessing(false)
      }
    }
    const rz = new window.Razorpay(options)
    rz.open()
    setProcessing(false)
  }

  const handleQuickPay = async (method) => {
    if (!email) return alert('Please enter your email address')
    setPaymentMethod(method)
    if (method === 'razorpay') {
      await payWithRazor()
    } else {
      await submit()
    }
  }

  return (
    <section className='card form-card'>
      <div className='section-title'>
        <div>
          <h2>💳 ERP secure checkout</h2>
          <p className='meta-text'>Complete payment processing, generate invoices and confirm delivery logistics.</p>
        </div>
        <span className='badge'>Total INR {(total/100).toFixed(2)}</span>
      </div>

      <div className='checkout-grid'>
        <div className='panel checkout-items'>
          <h3>📦 Order items ({items.length})</h3>
          {items.length ? (
            <ul className='list-group'>
              {items.map(it => (
                <li key={it.id} className='list-item checkout-line'>
                  <div>
                    <strong>{it.product?.name || 'Unknown item'}</strong>
                    <p className='meta-text'>SKU: {it.product?.slug || 'AUTO'} | Qty: {it.qty}</p>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <strong>INR {((it.product?.price||0) * (it.qty||1) / 100).toFixed(2)}</strong>
                    <p className='meta-text'>@ INR {((it.product?.price||0) / 100).toFixed(2)} each</p>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <p className='meta-text'>No items in order</p>
          )}
          
          <div style={{ borderTop: '2px solid var(--border)', margin: '16px 0', paddingTop: 16 }}>
            <div className='summary-row' style={{ fontSize: '1rem' }}>
              <span>Subtotal</span>
              <strong>INR {(total/100).toFixed(2)}</strong>
            </div>
          </div>
        </div>

        <div className='panel checkout-form'>
          <h3>💰 Payment details</h3>
          <div className='form-grid'>
            <label>
              <span className='input-label'>Email address *</span>
              <input className='input' placeholder='your@email.com' value={email} onChange={e=>setEmail(e.target.value)} type='email' />
            </label>

            <div className='payment-methods'>
              <label className='radio-group'>
                <input type='radio' name='payment' value='razorpay' checked={paymentMethod==='razorpay'} onChange={e=>setPaymentMethod(e.target.value)} />
                <span>💳 Pay with Razorpay (Cards, UPI, Wallet)</span>
              </label>
              <label className='radio-group'>
                <input type='radio' name='payment' value='invoice' checked={paymentMethod==='invoice'} onChange={e=>setPaymentMethod(e.target.value)} />
                <span>📄 Create invoice only</span>
              </label>
            </div>

            <div style={{ paddingTop: 8 }}>
              <button 
                className='button button-primary' 
                onClick={()=>handleQuickPay(paymentMethod)} 
                disabled={processing || !email}
                style={{ width: '100%' }}
              >
                {processing ? 'Processing...' : paymentMethod === 'razorpay' ? '💳 Pay now' : '📄 Create invoice'}
              </button>
            </div>
          </div>

          <div className='info-box' style={{ marginTop: 16 }}>
            <h4>🔒 Security & Features</h4>
            <ul style={{ margin: 0, paddingLeft: 20, fontSize: '0.9rem' }}>
              <li>SSL encrypted payment processing</li>
              <li>PCI DSS compliant checkout</li>
              <li>Instant invoice generation</li>
              <li>Email receipt delivery</li>
            </ul>
          </div>
        </div>
      </div>

      {result && (
        <div className='panel result-panel' style={{ marginTop: 20 }}>
          <div className='section-title'>
            <h3>✅ Transaction result</h3>
            <span className='badge'>{result.status || 'processed'}</span>
          </div>
          <pre style={{ maxHeight: 300, overflow: 'auto' }}>{JSON.stringify(result,null,2)}</pre>
        </div>
      )}
    </section>
  )
}


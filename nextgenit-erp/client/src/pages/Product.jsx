import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
export default function Product(){
  const { slug } = useParams()
  const [p, setP] = useState(null)
  const nav = useNavigate()
  useEffect(()=>{
    fetch('/api/products/' + slug).then(r=>r.json()).then(j=>setP(j))
  },[slug])
  if(!p) return <div className='card'><h2>Loading item details…</h2></div>

  return (
    <article className='card product-detail'>
      <div className='section-title'>
        <div>
          <h2>{p.name}</h2>
          <p className='meta-text'>{p.description || 'ERP item details, stock tracking and pricing summary.'}</p>
        </div>
        <span className='badge'>{p.currency||'INR'} {(p.price/100).toFixed(2)}</span>
      </div>
      <div className='product-display'>
        <div className='media'>
          {p.image ? <img src={p.image} alt={p.name} /> : <div className='image-placeholder' />}
        </div>
        <div className='product-info'>
          <div className='detail-row'>
            <strong>Stock</strong>
            <span>{p.stock ?? 'N/A'}</span>
          </div>
          <div className='detail-row'>
            <strong>Category</strong>
            <span>{p.category || 'ERP Inventory'}</span>
          </div>
          <div className='detail-row'>
            <strong>Status</strong>
            <span>{p.stock > 0 ? 'In stock' : 'Restock required'}</span>
          </div>
          <button className='button button-primary' onClick={async ()=>{
            const resp = await fetch('/api/cart/add',{
              method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({ productId: p._id || p.id, qty: 1 })
            })
            const j = await resp.json()
            if(j.cartId) localStorage.setItem('cartId', j.cartId)
            alert('Added to ERP cart!')
            nav('/cart')
          }}>Add to cart</button>
        </div>
      </div>
    </article>
  )
}

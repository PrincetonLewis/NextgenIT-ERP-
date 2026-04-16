import React, { useEffect, useState } from 'react'
export default function AdminProducts(){
  const [products, setProducts] = useState([])
  const [token, setToken] = useState('admintoken123')
  const [form, setForm] = useState({ slug:'', name:'', description:'', price:0, stock:0, image: null })

  useEffect(()=>{}, [])

  const load = async ()=>{
    const r = await fetch('/api/admin/products', { headers:{ 'x-admin-token': token } })
    const j = await r.json(); setProducts(j.products||[])
  }

  const create = async ()=>{
    const fd = new FormData()
    fd.append('slug', form.slug); fd.append('name', form.name); fd.append('description', form.description)
    fd.append('price', form.price); fd.append('stock', form.stock)
    if(form.image) fd.append('image', form.image)
    const r = await fetch('/api/admin/products', { method:'POST', headers: { 'x-admin-token': token }, body: fd })
    const j = await r.json(); alert(JSON.stringify(j)); load()
  }

  const remove = async (id) => {
    if(!confirm('Delete item from inventory?')) return
    const r = await fetch('/api/admin/products/' + id, { method: 'DELETE', headers: { 'x-admin-token': token } })
    const j = await r.json(); alert(JSON.stringify(j)); load()
  }

  const edit = async (p) => {
    const name = prompt('New item name', p.name)
    if(name === null) return
    const fd = new FormData(); fd.append('name', name)
    const r = await fetch('/api/admin/products/' + p._id, { method: 'PUT', headers: { 'x-admin-token': token }, body: fd })
    const j = await r.json(); alert(JSON.stringify(j)); load()
  }

  return (
    <section className='card admin-products-page'>
      <div className='section-title'>
        <div>
          <h2>ERP Inventory Manager</h2>
          <p className='meta-text'>Manage product stock, services, pricing and procurement data with fast admin controls.</p>
        </div>
        <button className='button button-primary' onClick={load}>Load Inventory</button>
      </div>

      <div className='grid-2 content-split' style={{ marginBottom: 24 }}>
        <div className='card form-card'>
          <div className='section-title'>
            <h3>Create inventory item</h3>
            <span className='badge'>Admin</span>
          </div>
          <div className='form-grid'>
            <input className='input' placeholder='Admin token' value={token} onChange={e=>setToken(e.target.value)} />
            <input className='input' placeholder='Item slug' value={form.slug} onChange={e=>setForm({...form,slug:e.target.value})} />
            <input className='input' placeholder='Item name' value={form.name} onChange={e=>setForm({...form,name:e.target.value})} />
            <textarea className='textarea' placeholder='Description' value={form.description} onChange={e=>setForm({...form,description:e.target.value})} rows={3} />
            <input className='input' placeholder='Price in smallest unit' type='number' value={form.price} onChange={e=>setForm({...form,price:e.target.value})} />
            <input className='input' placeholder='Stock quantity' type='number' value={form.stock} onChange={e=>setForm({...form,stock:e.target.value})} />
            <input className='input' type='file' onChange={e=>setForm({...form,image: e.target.files[0]})} />
            <button className='button button-secondary' onClick={create}>Create Item</button>
          </div>
        </div>

        <div className='panel'>
          <h3>Inventory snapshot</h3>
          <p className='meta-text'>Use this preview to verify your ERP stock and security controls.</p>
          <div className='summary-row'>
            <span>Total inventory items</span>
            <strong>{products.length}</strong>
          </div>
          <div className='summary-row muted'>Manage stock levels, visibility, and pricing in one place.</div>
        </div>
      </div>

      <div>
        <div className='section-title'>
          <h3>Inventory items</h3>
          <span className='badge'>{products.length} items</span>
        </div>
        <ul className='list-group'>
          {products.map(p=> (
            <li key={p._id} className='list-item'>
              <div>
                <strong>{p.name}</strong>
                <p className='meta-text'>{p.description || 'ERP inventory item with full specification.'}</p>
              </div>
              <div className='actions'>
                <span className='badge'>{(p.price||0)/100} INR</span>
                <button className='button button-secondary' onClick={()=>edit(p)}>Edit</button>
                <button className='button button-secondary' onClick={()=>remove(p._id)}>Delete</button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

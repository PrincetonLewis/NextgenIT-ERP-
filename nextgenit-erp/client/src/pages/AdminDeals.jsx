import React, { useEffect, useState } from 'react';
import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd';

export default function AdminDeals() {
  const [deals, setDeals] = useState([]);
  const [stages, setStages] = useState([]);
  const [contacts, setContacts] = useState([]);
  const [companies, setCompanies] = useState([]);
  const [form, setForm] = useState({ title: '', contact_id: '', company_id: '', value: 0, stage_id: '', expected_close_date: '' });
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    loadPipeline();
    loadCRM();
  }, []);

  const loadPipeline = async () => {
    const r = await fetch('/api/deals');
    const j = await r.json();
    setDeals(j.deals || []);
    setStages(j.stages || []);
  };

  const loadCRM = async () => {
    const r = await fetch('/api/deals/crm');
    const j = await r.json();
    setContacts(j.contacts || []);
    setCompanies(j.companies || []);
  };

  const createDeal = async () => {
    const r = await fetch('/api/deals', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form)
    });
    if (r.ok) {
      setForm({ title: '', contact_id: '', company_id: '', value: 0, stage_id: '', expected_close_date: '' });
      setShowForm(false);
      loadPipeline();
    }
  };

  const onDragEnd = async (result) => {
    if (!result.destination) return;
    const { draggableId, destination } = result;
    const stage_id = destination.droppableId;
    const r = await fetch(`/api/deals/${draggableId}/stage`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ stage_id })
    });
    if (r.ok) {
      loadPipeline();
    }
  };

  const totalValue = deals.reduce((sum, d) => sum + (d.value || 0), 0);
  const wonDeals = deals.filter(d => d.status === 'won');
  const lostDeals = deals.filter(d => d.status === 'lost');
  const forecast = deals.reduce((sum, d) => sum + (d.value * d.probability / 100), 0);

  return (
    <section className='card admin-deals-page'>
      <div className='section-title'>
        <div>
          <h2>Sales Pipeline</h2>
          <p className='meta-text'>Kanban view of deals. Drag deals between stages to update.</p>
        </div>
        <button className='button button-primary' onClick={() => setShowForm(!showForm)}>
          {showForm ? 'Cancel' : 'Create Deal'}
        </button>
      </div>

      {showForm && (
        <div className='card form-card'>
          <h3>Create New Deal</h3>
          <div className='form-grid'>
            <input className='input' placeholder='Deal Title' value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} />
            <select className='select' value={form.contact_id} onChange={e => setForm({ ...form, contact_id: e.target.value })}>
              <option value=''>Select Contact</option>
              {contacts.map(c => <option key={c._id} value={c._id}>{c.name}</option>)}
            </select>
            <select className='select' value={form.company_id} onChange={e => setForm({ ...form, company_id: e.target.value })}>
              <option value=''>Select Company</option>
              {companies.map(c => <option key={c._id} value={c._id}>{c.name}</option>)}
            </select>
            <input className='input' placeholder='Value (₹)' type='number' value={form.value} onChange={e => setForm({ ...form, value: Number(e.target.value) })} />
            <select className='select' value={form.stage_id} onChange={e => setForm({ ...form, stage_id: e.target.value })}>
              <option value=''>Select Stage</option>
              {stages.map(s => <option key={s._id} value={s._id}>{s.name}</option>)}
            </select>
            <input className='input' placeholder='Expected Close Date' type='date' value={form.expected_close_date} onChange={e => setForm({ ...form, expected_close_date: e.target.value })} />
            <button className='button button-primary' onClick={createDeal}>Create</button>
          </div>
        </div>
      )}

      <div className='grid-2 content-split' style={{ marginBottom: 24 }}>
        <div className='card'>
          <h3>Dashboard</h3>
          <p>Total Deals Value: ₹{totalValue.toLocaleString()}</p>
          <p>Won Deals: {wonDeals.length}</p>
          <p>Lost Deals: {lostDeals.length}</p>
          <p>Forecast Revenue: ₹{forecast.toLocaleString()}</p>
        </div>
      </div>

      <DragDropContext onDragEnd={onDragEnd}>
        <div className='kanban-board'>
          {stages.map(stage => (
            <div key={stage._id} className='kanban-column'>
              <h3>{stage.name}</h3>
              <Droppable droppableId={stage._id}>
                {(provided) => (
                  <div ref={provided.innerRef} {...provided.droppableProps} className='kanban-list'>
                    {deals.filter(d => d.stage_id === stage._id).map((deal, index) => (
                      <Draggable key={deal._id} draggableId={deal._id} index={index}>
                        {(provided) => (
                          <div ref={provided.innerRef} {...provided.draggableProps} {...provided.dragHandleProps} className='kanban-card'>
                            <h4>{deal.title}</h4>
                            <p>₹{deal.value.toLocaleString()}</p>
                            <p>{deal.probability}%</p>
                          </div>
                        )}
                      </Draggable>
                    ))}
                    {provided.placeholder}
                  </div>
                )}
              </Droppable>
            </div>
          ))}
        </div>
      </DragDropContext>
    </section>
  );
}

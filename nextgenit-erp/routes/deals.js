const express = require('express');
const router = express.Router();
const { deals, deal_stages, deal_activities, contacts, companies } = require('../db');

// Get all deals for pipeline
router.get('/', async (req, res) => {
  try {
    const allDeals = await deals.find({});
    const stages = await deal_stages.find({}).sort({ order: 1 });
    res.json({ deals: allDeals, stages });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create deal
router.post('/', async (req, res) => {
  try {
    const { title, contact_id, company_id, value, stage_id, expected_close_date } = req.body;
    const stage = await deal_stages.findOne({ _id: stage_id });
    const probability = stage ? (stage.name === 'Lead' ? 10 : stage.name === 'Qualified' ? 30 : stage.name === 'Proposal' ? 60 : stage.name === 'Won' ? 100 : 0) : 0;
    const deal = {
      title,
      contact_id,
      company_id,
      value: parseFloat(value),
      stage_id,
      probability,
      expected_close_date,
      status: 'open',
      created_at: new Date(),
      updated_at: new Date()
    };
    const inserted = await deals.insert(deal);
    res.json(inserted);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update deal stage
router.patch('/:id/stage', async (req, res) => {
  try {
    const { stage_id } = req.body;
    const stage = await deal_stages.findOne({ _id: stage_id });
    const status = stage.name === 'Won' ? 'won' : stage.name === 'Lost' ? 'lost' : 'open';
    const probability = stage ? (stage.name === 'Lead' ? 10 : stage.name === 'Qualified' ? 30 : stage.name === 'Proposal' ? 60 : stage.name === 'Won' ? 100 : 0) : 0;
    const updated = await deals.update({ _id: req.params.id }, { $set: { stage_id, status, probability, updated_at: new Date() } });
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Add activity
router.post('/:id/activity', async (req, res) => {
  try {
    const { type, notes, activity_date } = req.body;
    const activity = {
      deal_id: req.params.id,
      type,
      notes,
      activity_date: activity_date || new Date(),
      created_at: new Date()
    };
    const inserted = await deal_activities.insert(activity);
    res.json(inserted);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get contacts and companies for selection
router.get('/crm', async (req, res) => {
  try {
    const allContacts = await contacts.find({});
    const allCompanies = await companies.find({});
    res.json({ contacts: allContacts, companies: allCompanies });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
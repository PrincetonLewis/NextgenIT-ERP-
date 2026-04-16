const express = require('express');
const router = express.Router();

router.get('/modules', (req, res) => {
	res.json({
		modules: [
			{
				id: 'inventory-optimization',
				name: 'Inventory Optimization',
				description: 'Automated inventory tracking with reorder alerts',
				price: 220000
			},
			{
				id: 'sales-forecasting',
				name: 'Sales Forecasting',
				description: 'Predict sales and pipeline revenue with AI-driven forecasts',
				price: 185000
			},
			{
				id: 'order-management',
				name: 'Order Management',
				description: 'Streamline order capture, fulfillment and delivery updates',
				price: 175000
			},
			{
				id: 'financial-reports',
				name: 'Financial Reports',
				description: 'Generate consolidated finance dashboards and audit-ready reports',
				price: 240000
			},
			{
				id: 'crm-automation',
				name: 'CRM Automation',
				description: 'Track customer interactions, leads and account relationships',
				price: 195000
			}
		]
	});
});

router.get('/lookup/:id', (req, res) => {
	res.json({ module_id: req.params.id, status: 'found' });
});

module.exports = router;

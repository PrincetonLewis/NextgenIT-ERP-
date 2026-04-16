const express = require('express');
const router = express.Router();

router.get('/discovery', (req, res) => {
	res.json({
		modules: [
			{ name: 'Dashboard', path: '/dashboard' },
			{ name: 'Inventory', path: '/inventory' },
			{ name: 'Users', path: '/users' },
			{ name: 'Roles', path: '/roles' },
			{ name: 'Permissions', path: '/permissions' },
			{ name: 'Audit Logs', path: '/audit-logs' },
			{ name: 'Settings', path: '/settings' }
		]
	});
});

router.get('/modules', (req, res) => {
	res.json({
		erp_modules: [
			{ id: 'inventory-optimization', name: 'Inventory Optimization' },
			{ id: 'sales-forecasting', name: 'Sales Forecasting' },
			{ id: 'order-management', name: 'Order Management' },
			{ id: 'financial-reports', name: 'Financial Reports' },
			{ id: 'crm-automation', name: 'CRM Automation' }
		]
	});
});

module.exports = router;

const express = require('express');
const router = express.Router();

// Auth routes
router.use('/auth', require('./auth'));

// Admin routes
router.use('/admin', require('./admin'));

// ERP module routes
router.use('/erp', require('./erp'));

// Deals routes
router.use('/deals', require('./deals'));

// Health check and config
router.get('/config', (req, res) => {
	res.json({
		app: 'NextgenIT ERP',
		version: '1.0.0',
		auth: 'jwt',
		features: ['inventory', 'sales', 'orders', 'users', 'roles', 'permissions', 'audit-logs']
	});
});

module.exports = router;

const express = require('express');
const router = express.Router();

router.post('/signup', (req, res) => {
	res.json({ status: 'ok', message: 'Signup route' });
});

router.post('/login', (req, res) => {
	res.json({ status: 'ok', message: 'Login route' });
});

router.post('/logout', (req, res) => {
	res.json({ status: 'ok', message: 'Logout route' });
});

module.exports = router;

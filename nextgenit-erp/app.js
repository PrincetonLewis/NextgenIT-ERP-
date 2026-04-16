require('dotenv').config();
const express = require('express');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();

// CORS: allow specific origin if provided (client dev server)
const CLIENT_ORIGIN = process.env.CLIENT_ORIGIN || null;
if (CLIENT_ORIGIN) app.use(cors({ origin: CLIENT_ORIGIN })); else app.use(cors());

app.use(bodyParser.json());
app.use(express.static('public'));

// security
app.use(helmet({ contentSecurityPolicy: { directives: { defaultSrc: ["'self'"], scriptSrc: ["'self'", 'https://checkout.razorpay.com', 'https://accounts.google.com', 'https://apis.google.com'], imgSrc: ["'self'", 'data:'], connectSrc: ["'self'"], styleSrc: ["'self'", "'unsafe-inline'"] }}}));
app.set('trust proxy', 1);

// global rate limit
app.use(rateLimit({ windowMs: 15 * 60 * 1000, max: 1000 }));

// serve uploaded images
app.use('/uploads', express.static('public/uploads'));

// API routes
const apiRouter = require('./routes');
app.use('/api', apiRouter);

// Health endpoint
app.get('/health', (req, res) => res.json({ status: 'ok', uptime: process.uptime() }));

// Basic error handler
app.use((err, req, res, next) => {
	console.error(err && err.stack ? err.stack : err);
	res.status(500).json({ error: 'internal_server_error' });
});

// Initialize DB
const { init } = require('./db');

module.exports = { app, init };

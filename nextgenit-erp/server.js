require('dotenv').config();
const fs = require('fs');
const path = require('path');
const { app, init } = require('./app');

const port = process.env.PORT || 3000;
const LOG_DIR = path.join(__dirname, 'logs');
if (!fs.existsSync(LOG_DIR)) {
	try { fs.mkdirSync(LOG_DIR); } catch (e) { console.error('Failed to create logs dir', e); }
}

// Global error handlers to capture startup crashes
process.on('uncaughtException', (err) => {
	const msg = `[uncaughtException] ${new Date().toISOString()} ${err && err.stack ? err.stack : err}\n`;
	try { fs.appendFileSync(path.join(LOG_DIR, 'server.err.log'), msg); } catch (e) { console.error('write-errlog-failed', e); }
	console.error(msg);
	// keep process alive for now - allow external restart
});
process.on('unhandledRejection', (reason) => {
	const msg = `[unhandledRejection] ${new Date().toISOString()} ${reason}\n`;
	try { fs.appendFileSync(path.join(LOG_DIR, 'server.err.log'), msg); } catch (e) { console.error('write-errlog-failed', e); }
	console.error(msg);
});

(async function start() {
	try {
		console.log('Initializing database...');
		await init();

		// Default root file
		app.get('/', (req, res) => res.sendFile(path.join(__dirname, 'public', 'index.html')));

		// Ensure health endpoint present (app also includes one)
		if (!app._router || !app._router.stack.find(s => s.route && s.route.path === '/health')) {
			app.get('/health', (req, res) => res.json({ status: 'ok', uptime: process.uptime() }));
		}

		const server = app.listen(port, () => {
            const msg = `NextgenIT ERP server running on http://localhost:${port}\n`;
			console.log(msg);
		});

		server.on('error', (err) => {
			const msg = `[server_error] ${new Date().toISOString()} ${err && err.stack ? err.stack : err}\n`;
			try { fs.appendFileSync(path.join(LOG_DIR, 'server.err.log'), msg); } catch (e) { console.error('write-errlog-failed', e); }
			console.error(msg);
		});
	} catch (err) {
		const msg = `Failed to initialize application ${err && err.stack ? err.stack : err}`;
		try { fs.appendFileSync(path.join(LOG_DIR, 'server.err.log'), `[init_failed] ${new Date().toISOString()} ${msg}\n`); } catch (e) { console.error('write-errlog-failed', e); }
		console.error(msg);
		process.exit(1);
	}
})();

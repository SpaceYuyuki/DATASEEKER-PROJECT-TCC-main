const { existsSync } = require('node:fs');
const path = require('node:path');

// Carrega o .env ao lado deste arquivo também quando usamos node app.js.
const envFile = path.join(__dirname, '.env');
if (existsSync(envFile)) process.loadEnvFile(envFile);

const app = require('./Config/express')();
app.locals.sessionReady.then(() => {
  app.listen(Number(process.env.PORT || 3000), '127.0.0.1', () => console.log('DataSeeker iniciado.'));
}).catch(() => { process.exitCode = 1; });

const dotenv = require('dotenv');

dotenv.config();

const app = require('./src/app');
const { testConnection } = require('./src/db');

const port = Number(process.env.PORT || 4000);

async function start() {
  await testConnection();
  app.listen(port, () => {
    console.log(`API listening on http://localhost:${port}`);
  });
}

start().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});

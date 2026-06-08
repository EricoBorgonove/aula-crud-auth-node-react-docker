const app = require('./app');
const env = require('./config/env');
const pool = require('./config/db');

async function startServer() {
  try {
    await pool.query('SELECT 1');
    console.log('Banco de dados conectado com sucesso.');

    app.listen(env.port, () => {
      console.log(`API rodando em http://localhost:${env.port}`);
    });
  } catch (error) {
    console.error('Erro ao iniciar o servidor:', error);
    process.exit(1);
  }
}

startServer();

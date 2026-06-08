require('dotenv').config();

const env = {
  nodeEnv: process.env.NODE_ENV || 'development',
  port: Number(process.env.PORT || 3337),
  frontendUrl: process.env.FRONTEND_URL || 'http://localhost:5179',
  jwtSecret: process.env.JWT_SECRET || 'segredo_didatico_mude_em_producao',
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '1d',
  db: {
    host: process.env.DB_HOST || 'localhost',
    port: Number(process.env.DB_PORT || 5432),
    database: process.env.DB_NAME || 'aula_auth_db',
    user: process.env.DB_USER || 'aulauser',
    password: process.env.DB_PASSWORD || 'aulapass'
  }
};

module.exports = env;

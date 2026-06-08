const express = require('express');
const cors = require('cors');
const env = require('./config/env');
const userRoutes = require('./modules/users/user.routes');
const authRoutes = require('./modules/auth/auth.routes');
const authMiddleware = require('./middlewares/authMiddleware');
const notFoundMiddleware = require('./middlewares/notFoundMiddleware');
const errorMiddleware = require('./middlewares/errorMiddleware');

const app = express();

app.use(cors({
  origin: env.frontendUrl,
  credentials: true
}));

app.use(express.json());

app.get('/health', (req, res) => {
  return res.status(200).json({
    status: 'ok',
    message: 'API funcionando.'
  });
});

app.use('/api/users', userRoutes);
app.use('/api/auth', authRoutes);

app.get('/api/private/message', authMiddleware, (req, res) => {
  return res.status(200).json({
    message: `Olá, ${req.user.name}. Você acessou uma rota protegida!`,
    loggedUser: req.user
  });
});

app.use(notFoundMiddleware);
app.use(errorMiddleware);

module.exports = app;

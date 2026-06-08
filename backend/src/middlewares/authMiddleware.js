const jwt = require('jsonwebtoken');
const env = require('../config/env');
const HttpError = require('../utils/HttpError');

function authMiddleware(req, res, next) {
  const authorization = req.headers.authorization;

  if (!authorization) {
    throw new HttpError(401, 'Token não informado. Faça login para acessar esta rota.');
  }

  const [type, token] = authorization.split(' ');

  if (type !== 'Bearer' || !token) {
    throw new HttpError(401, 'Formato de token inválido. Use: Bearer SEU_TOKEN.');
  }

  try {
    const decoded = jwt.verify(token, env.jwtSecret);
    req.user = decoded;
    return next();
  } catch (error) {
    throw new HttpError(401, 'Token inválido ou expirado.');
  }
}

module.exports = authMiddleware;

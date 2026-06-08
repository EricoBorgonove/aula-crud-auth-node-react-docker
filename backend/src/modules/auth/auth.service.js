const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const env = require('../../config/env');
const userRepository = require('../users/user.repository');
const HttpError = require('../../utils/HttpError');

function sanitizeUser(user) {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    createdAt: user.created_at,
    updatedAt: user.updated_at
  };
}

async function login({ email, password }) {
  const user = await userRepository.findByEmail(email);

  if (!user) {
    throw new HttpError(401, 'E-mail ou senha inválidos.');
  }

  const passwordMatches = await bcrypt.compare(password, user.password_hash);

  if (!passwordMatches) {
    throw new HttpError(401, 'E-mail ou senha inválidos.');
  }

  const token = jwt.sign(
    {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role
    },
    env.jwtSecret,
    { expiresIn: env.jwtExpiresIn }
  );

  return {
    token,
    user: sanitizeUser(user)
  };
}

async function me(userId) {
  const user = await userRepository.findById(userId);

  if (!user) {
    throw new HttpError(404, 'Usuário não encontrado.');
  }

  return user;
}

module.exports = {
  login,
  me
};

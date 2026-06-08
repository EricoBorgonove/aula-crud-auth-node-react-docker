const authService = require('./auth.service');

async function login(req, res) {
  const result = await authService.login(req.body);

  return res.status(200).json({
    message: 'Login realizado com sucesso.',
    ...result
  });
}

async function me(req, res) {
  const user = await authService.me(req.user.id);

  return res.status(200).json({ user });
}

module.exports = {
  login,
  me
};

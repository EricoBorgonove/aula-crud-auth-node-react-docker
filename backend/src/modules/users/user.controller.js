const userService = require('./user.service');

async function create(req, res) {
  const user = await userService.createUser(req.body);

  return res.status(201).json({
    message: 'Usuário criado com sucesso.',
    user
  });
}

async function list(req, res) {
  const users = await userService.listUsers();

  return res.status(200).json({ users });
}

async function show(req, res) {
  const user = await userService.getUserById(req.params.id);

  return res.status(200).json({ user });
}

async function update(req, res) {
  const user = await userService.updateUser(req.params.id, req.body);

  return res.status(200).json({
    message: 'Usuário atualizado com sucesso.',
    user
  });
}

async function remove(req, res) {
  const user = await userService.deleteUser(req.params.id);

  return res.status(200).json({
    message: 'Usuário removido com sucesso.',
    user
  });
}

module.exports = {
  create,
  list,
  show,
  update,
  remove
};

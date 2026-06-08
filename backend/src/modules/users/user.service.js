const bcrypt = require('bcryptjs');
const userRepository = require('./user.repository');
const HttpError = require('../../utils/HttpError');

async function createUser({ name, email, password }) {
  const existingUser = await userRepository.findByEmail(email);

  if (existingUser) {
    throw new HttpError(409, 'Já existe um usuário cadastrado com este e-mail.');
  }

  const passwordHash = await bcrypt.hash(password, 10);

  return userRepository.create({
    name,
    email,
    passwordHash
  });
}

async function listUsers() {
  return userRepository.findAll();
}

async function getUserById(id) {
  const user = await userRepository.findById(id);

  if (!user) {
    throw new HttpError(404, 'Usuário não encontrado.');
  }

  return user;
}

async function updateUser(id, data) {
  await getUserById(id);

  if (data.email) {
    const userWithSameEmail = await userRepository.findByEmail(data.email);

    if (userWithSameEmail && Number(userWithSameEmail.id) !== Number(id)) {
      throw new HttpError(409, 'Este e-mail já está em uso por outro usuário.');
    }
  }

  const fieldsToUpdate = {
    name: data.name,
    email: data.email
  };

  if (data.password) {
    fieldsToUpdate.passwordHash = await bcrypt.hash(data.password, 10);
  }

  return userRepository.update(id, fieldsToUpdate);
}

async function deleteUser(id) {
  const deletedUser = await userRepository.remove(id);

  if (!deletedUser) {
    throw new HttpError(404, 'Usuário não encontrado.');
  }

  return deletedUser;
}

module.exports = {
  createUser,
  listUsers,
  getUserById,
  updateUser,
  deleteUser
};

const pool = require('../../config/db');

function mapUser(row) {
  if (!row) return null;

  return {
    id: row.id,
    name: row.name,
    email: row.email,
    role: row.role,
    createdAt: row.created_at,
    updatedAt: row.updated_at
  };
}

async function create({ name, email, passwordHash }) {
  const result = await pool.query(
    `INSERT INTO users (name, email, password_hash)
     VALUES ($1, $2, $3)
     RETURNING id, name, email, role, created_at, updated_at`,
    [name, email, passwordHash]
  );

  return mapUser(result.rows[0]);
}

async function findAll() {
  const result = await pool.query(
    `SELECT id, name, email, role, created_at, updated_at
     FROM users
     ORDER BY id ASC`
  );

  return result.rows.map(mapUser);
}

async function findById(id) {
  const result = await pool.query(
    `SELECT id, name, email, role, created_at, updated_at
     FROM users
     WHERE id = $1`,
    [id]
  );

  return mapUser(result.rows[0]);
}

async function findByEmail(email) {
  const result = await pool.query(
    `SELECT id, name, email, password_hash, role, created_at, updated_at
     FROM users
     WHERE email = $1`,
    [email]
  );

  return result.rows[0] || null;
}

async function update(id, fields) {
  const allowedFields = {
    name: 'name',
    email: 'email',
    passwordHash: 'password_hash'
  };

  const entries = Object.entries(fields).filter(([, value]) => value !== undefined);
  const setClauses = entries.map(([key], index) => `${allowedFields[key]} = $${index + 1}`);
  const values = entries.map(([, value]) => value);

  values.push(id);

  const result = await pool.query(
    `UPDATE users
     SET ${setClauses.join(', ')}
     WHERE id = $${values.length}
     RETURNING id, name, email, role, created_at, updated_at`,
    values
  );

  return mapUser(result.rows[0]);
}

async function remove(id) {
  const result = await pool.query(
    `DELETE FROM users
     WHERE id = $1
     RETURNING id, name, email, role, created_at, updated_at`,
    [id]
  );

  return mapUser(result.rows[0]);
}

module.exports = {
  create,
  findAll,
  findById,
  findByEmail,
  update,
  remove
};

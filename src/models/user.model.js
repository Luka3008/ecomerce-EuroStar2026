const bcrypt = require('bcryptjs');

const users = [
  {
    id: 1,
    email: 'alice@example.com',
    password: bcrypt.hashSync('password123', 10),
    name: 'Alice Johnson',
  },
  {
    id: 2,
    email: 'bob@example.com',
    password: bcrypt.hashSync('password123', 10),
    name: 'Bob Smith',
  },
  {
    id: 3,
    email: 'carol@example.com',
    password: bcrypt.hashSync('password123', 10),
    name: 'Carol Williams',
  },
];

let nextUserId = 4;

const findByEmail = (email) => users.find((user) => user.email === email);

const findById = (id) => users.find((user) => user.id === id);

const create = ({ email, password, name }) => {
  const user = {
    id: nextUserId++,
    email,
    password: bcrypt.hashSync(password, 10),
    name,
  };
  users.push(user);
  return user;
};

const toPublic = ({ id, email, name }) => ({ id, email, name });

module.exports = {
  findByEmail,
  findById,
  create,
  toPublic,
  getAll: () => users.map(toPublic),
};

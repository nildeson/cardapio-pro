const mysql = require('mysql2/promise');

const db = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: 'w31d48s38', // coloque sua senha
  database: 'cardapio_pro'
});

module.exports = db;
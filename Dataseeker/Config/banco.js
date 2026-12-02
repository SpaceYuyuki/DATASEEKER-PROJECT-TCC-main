const mysql = require('mysql2/promise');
let pool;

// A conexão só é criada quando uma consulta for necessária.
exports.conectar = function conectar() {
  if (!process.env.DB_USER || !process.env.DB_NAME) {
    throw new Error('Configure DB_USER e DB_NAME no arquivo .env.');
  }
  if (!pool) {
    pool = mysql.createPool({
      host: process.env.DB_HOST || 'localhost',
      port: Number(process.env.DB_PORT || 3306),
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD || '',
      database: process.env.DB_NAME,
      connectionLimit: 5,
      connectTimeout: 5000
    });
  }
  return pool;
};

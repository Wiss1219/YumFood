const mysql = require('mysql2/promise');

const pool = mysql.createPool({
    host: process.env.DB_HOST || process.env.db_host || 'localhost',
    user: process.env.DB_USER || process.env.db_user || 'root',
    password: process.env.DB_PASSWORD || process.env.db_password || 'root1234',
    database: process.env.DB_NAME || process.env.db_name || 'test_database',
    port: Number(process.env.DB_PORT || process.env.db_port || 3306),
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
});

module.exports = pool;
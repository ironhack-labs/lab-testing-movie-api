const { Pool } = require('pg')

const pool = new Pool({
  user: process.env.DB_USER || 'postgres',
  host: process.env.DB_HOST || 'localhost',
  database: process.env.NODE_ENV === 'test'
    ? process.env.DB_TEST_NAME || 'peliculas_test'
    : process.env.DB_NAME || 'peliculas_db',
  password: process.env.DB_PASSWORD || '',
  port: process.env.DB_PORT || 5432,
})

module.exports = pool
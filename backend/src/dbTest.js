const { Client } = require('pg');
require('dotenv').config();

const client = new Client({
  connectionString: process.env.DATABASE_URL,
});

client.connect()
  .then(() => {
    console.log('Connected to PostgreSQL database');
    return client.query('SELECT NOW()');
  })
  .then(result => {
    console.log('Database timestamp:', result.rows[0]);
    return client.end();
  })
  .catch(err => {
    console.error('Database connection error:', err);
    process.exit(1);
  });

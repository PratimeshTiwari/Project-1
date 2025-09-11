import { pool } from './db.js';
import dotenv from 'dotenv';
import path from 'path';

dotenv.config();

console.log('DB_HOST:', process.env.DB_HOST);
console.log('DB_USER:', process.env.DB_USER);
console.log('DB_PASSWORD:', process.env.DB_PASSWORD);
console.log('DB_NAME:', process.env.DB_NAME);
console.log('DB_PORT:', process.env.DB_PORT);

async function testConnection() {
    try {
        const [rows] = await pool.query('SELECT VERSION()');
        console.log('Database connected:', rows);
    } catch (err) {
        console.error('DB Connection Error:', err.message);
    }
}

testConnection();

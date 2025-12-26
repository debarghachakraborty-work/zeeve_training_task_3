import pool from '../config/db.js';

const createBillTable = async()=>{
     try {
    const query = `
      CREATE TABLE IF NOT EXISTS bills (
        id SERIAL PRIMARY KEY,
        user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
        title TEXT NOT NULL,
        amount NUMERIC(12,2) NOT NULL,
        due_date TIMESTAMPTZ,
        paid BOOLEAN DEFAULT false,
        created_at TIMESTAMPTZ DEFAULT now()
      );
    `;

    await pool.query(query);
    console.log('bills table created (or already exists)');
  } catch (error) {
    console.error('Error creating bills table:', error.message || error);
    process.exitCode = 1;
  } 
}


export default createBillTable;

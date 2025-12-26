import pool from '../config/db.js';
export const createOptionsTable = async () => {
  const queryText = `
    CREATE TABLE IF NOT EXISTS options (
        id SERIAL PRIMARY KEY,
        user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
        plan_type VARCHAR(50) NOT NULL,
        node_name VARCHAR(100) NOT NULL,
        server_location VARCHAR(100) NOT NULL,
        sw_update varchar(50) NOT NULL,
        network_type VARCHAR(50) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
  `;
    try{
        await pool.query(queryText);
        console.log('Options table created successfully');
    }catch(error){
        console.error('Error creating options table:', error.message || error);
        process.exitCode = 1;
    } 
}
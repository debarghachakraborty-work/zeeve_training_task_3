import pool from '../../config/db.js';

export async function createBill({ user_id, title, amount, due_date, paid = false }) {
  const query = `
    INSERT INTO bills (user_id, title, amount, due_date, paid)
    VALUES ($1, $2, $3, $4, $5)
    RETURNING id, user_id, title, amount, due_date, paid, created_at;
  `;
  const values = [user_id, title, amount, due_date, paid];
  const { rows } = await pool.query(query, values);
  return rows[0];
}

export async function getBillsByUser(user_id) {
  const { rows } = await pool.query(
    `SELECT id, user_id, title, amount, due_date, paid, created_at
     FROM bills
     WHERE user_id = $1
     ORDER BY created_at DESC`,
    [user_id]
  );
  return rows;
}

export async function getBillById(id, user_id) {
  const { rows } = await pool.query(
    `SELECT id, user_id, title, amount, due_date, paid, created_at
     FROM bills
     WHERE id = $1 AND user_id = $2`,
    [id, user_id]
  );
  return rows[0];
}

export async function updateBill(id, user_id, fields) {
  const setClauses = [];
  const values = [];
  let idx = 1;

  for (const [key, value] of Object.entries(fields)) {
    setClauses.push(`${key} = $${idx}`);
    values.push(value);
    idx++;
  }

  if (setClauses.length === 0) return await getBillById(id, user_id);

  values.push(id);
  values.push(user_id);

  const query = `
    UPDATE bills SET ${setClauses.join(', ')}
    WHERE id = $${idx} AND user_id = $${idx + 1}
    RETURNING id, user_id, title, amount, due_date, paid, created_at;
  `;

  const { rows } = await pool.query(query, values);
  return rows[0];
}

export async function deleteBill(id, user_id) {
  const { rows } = await pool.query(
    `DELETE FROM bills WHERE id = $1 AND user_id = $2 RETURNING id`,
    [id, user_id]
  );
  return rows[0];
}

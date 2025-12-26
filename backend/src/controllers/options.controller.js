import pool from "../../config/db.js"

export const createOption = async (req, res) => {
  const user_id = req.user.id; // from middleware ✅

  const {
    plan_type,
    node_name,
    server_location,
    sw_update,
    network_type
  } = req.body;

  // Validation
  if (
    !plan_type ||
    !node_name ||
    !server_location ||
    !sw_update ||
    !network_type
  ) {
    return res.status(400).json({
      success: false,
      message: 'All fields are required'
    });
  }

  const query = `
    INSERT INTO options (
      user_id,
      plan_type,
      node_name,
      server_location,
      sw_update,
      network_type
    )
    VALUES ($1, $2, $3, $4, $5, $6)
    RETURNING *;
  `;

  try {
    const { rows } = await pool.query(query, [
      user_id,
      plan_type,
      node_name,
      server_location,
      sw_update,
      network_type
    ]);

    return res.status(201).json({
      success: true,
      message: 'Plan options saved successfully',
      data: rows[0]
    });
  } catch (error) {
    console.error('Error inserting plan options:', error);

    return res.status(500).json({
      success: false,
      message: 'Failed to save plan options'
    });
  }
};

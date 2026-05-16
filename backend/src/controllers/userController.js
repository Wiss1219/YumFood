const { pool } = require('../db');

async function getMe(req, res, next) {
  try {
    const userId = req.user.id;
    const [rows] = await pool.query(
      'SELECT id, name, email, role, created_at FROM users WHERE id = ?',
      [userId]
    );

    if (!rows.length) {
      return res.status(404).json({ message: 'User not found' });
    }

    return res.json(rows[0]);
  } catch (err) {
    return next(err);
  }
}

module.exports = { getMe };

const { pool } = require('../db');

async function listMenu(req, res, next) {
  try {
    const [rows] = await pool.query(
      'SELECT id, name, price, image, description FROM menu_items WHERE is_available = 1 ORDER BY id ASC'
    );
    return res.json({ items: rows });
  } catch (err) {
    return next(err);
  }
}

async function getMenuItem(req, res, next) {
  try {
    const id = Number(req.params.id);
    if (!id) {
      return res.status(400).json({ message: 'Invalid item id' });
    }

    const [rows] = await pool.query(
      'SELECT id, name, price, image, description FROM menu_items WHERE id = ?',
      [id]
    );

    if (!rows.length) {
      return res.status(404).json({ message: 'Item not found' });
    }

    return res.json(rows[0]);
  } catch (err) {
    return next(err);
  }
}

module.exports = { listMenu, getMenuItem };

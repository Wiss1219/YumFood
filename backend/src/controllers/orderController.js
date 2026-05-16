const { pool } = require('../db');

async function createOrder(req, res, next) {
  const userId = req.user.id;
  const { items } = req.body || {};

  if (!Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ message: 'Order items are required' });
  }

  const connection = await pool.getConnection();
  try {
    await connection.beginTransaction();

    const ids = items.map((item) => Number(item.id)).filter(Boolean);
    const [menuRows] = await connection.query(
      `SELECT id, price FROM menu_items WHERE id IN (${ids.map(() => '?').join(',')})`,
      ids
    );

    if (menuRows.length !== ids.length) {
      await connection.rollback();
      return res.status(400).json({ message: 'One or more items are invalid' });
    }

    const priceMap = new Map(menuRows.map((row) => [row.id, row.price]));
    let total = 0;

    const orderItems = items.map((item) => {
      const qty = Number(item.quantity || 1);
      const price = priceMap.get(Number(item.id));
      total += price * qty;
      return [Number(item.id), qty, price];
    });

    const [orderResult] = await connection.query(
      'INSERT INTO orders (user_id, total, status) VALUES (?, ?, ?)',
      [userId, total, 'pending']
    );

    const orderId = orderResult.insertId;
    const values = orderItems.map((row) => [orderId, ...row]);

    await connection.query(
      'INSERT INTO order_items (order_id, menu_item_id, quantity, price) VALUES ?',
      [values]
    );

    await connection.commit();

    return res.status(201).json({ id: orderId, total, status: 'pending' });
  } catch (err) {
    await connection.rollback();
    return next(err);
  } finally {
    connection.release();
  }
}

async function listMyOrders(req, res, next) {
  try {
    const userId = req.user.id;
    const [rows] = await pool.query(
      `SELECT o.id, o.total, o.status, o.created_at,
              JSON_ARRAYAGG(
                JSON_OBJECT(
                  'menuItemId', oi.menu_item_id,
                  'quantity', oi.quantity,
                  'price', oi.price
                )
              ) AS items
       FROM orders o
       LEFT JOIN order_items oi ON oi.order_id = o.id
       WHERE o.user_id = ?
       GROUP BY o.id
       ORDER BY o.created_at DESC`,
      [userId]
    );

    return res.json({ orders: rows });
  } catch (err) {
    return next(err);
  }
}

module.exports = { createOrder, listMyOrders };

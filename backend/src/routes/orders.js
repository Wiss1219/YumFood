const express = require('express');
const { authRequired } = require('../middleware/auth');
const { createOrder, listMyOrders } = require('../controllers/orderController');

const router = express.Router();

router.post('/', authRequired, createOrder);
router.get('/my', authRequired, listMyOrders);

module.exports = router;

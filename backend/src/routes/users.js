const express = require('express');
const { authRequired } = require('../middleware/auth');
const { getMe } = require('../controllers/userController');

const router = express.Router();

router.get('/me', authRequired, getMe);

module.exports = router;

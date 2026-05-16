const express = require('express');
const { listMenu, getMenuItem } = require('../controllers/menuController');

const router = express.Router();

router.get('/', listMenu);
router.get('/:id', getMenuItem);

module.exports = router;

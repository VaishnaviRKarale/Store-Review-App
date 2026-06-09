const express = require('express');
const router = express.Router();
const { authenticate, authorize } = require('../middleware/auth');
const { getStores, submitRating } = require('../controllers/storeController');

router.use(authenticate, authorize('user'));

router.get('/', getStores);
router.post('/:storeId/rate', submitRating);

module.exports = router;

const express = require('express');
const router = express.Router();
const authMiddleware = require('../middlewares/authMiddleware');
const { getAllUsers, approveOwner, getAllProperties, getAllBookings } = require('../controllers/adminController');

router.get('/users', authMiddleware, getAllUsers);
router.put('/approve/:id', authMiddleware, approveOwner);
router.get('/properties', authMiddleware, getAllProperties);
router.get('/bookings', authMiddleware, getAllBookings);

module.exports = router;
const express = require('express');
const router = express.Router();
const {
  login,
  logout,
  me,
  updatePassword,
  blockRegistration,
} = require('../controllers/authController');
const { requireAdmin } = require('../middleware/auth');
const { loginLimiter } = require('../middleware/rateLimit');

router.post('/login', loginLimiter, login);
router.post('/logout', logout);
router.get('/me', requireAdmin, me);
router.put('/password', requireAdmin, updatePassword);

// Explicitly deny any public registration attempts
router.post('/register', blockRegistration);
router.post('/signup', blockRegistration);

module.exports = router;

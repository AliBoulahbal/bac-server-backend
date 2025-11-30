const express = require('express');
const router = express.Router();

const auth = (req, res, next) => {
  const deviceId = req.headers['x-device-id'] || req.body?.deviceId;
  if (!deviceId) return res.status(401).json({ message: 'Authentication required' });
  req.deviceId = deviceId;
  next();
};

const ctrl = require('../controllers/authController');
// console.log('✅ Ctrl exports:', Object.keys(ctrl)); // Décommentez pour debug

router.post('/registerNewUser', ctrl.registerNewUser);
router.post('/registerUserInfo', auth, ctrl.updateUserInfo);

module.exports = router;
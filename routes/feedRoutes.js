const express = require('express');
const router = express.Router();
const { getAnnouncements, getVideosFeed } = require('../controllers/feedController');
const auth = require('../middleware/auth');

router.post('/getAnnouncements', auth, getAnnouncements);
router.post('/getVideosFeed', auth, getVideosFeed);
router.post('/getAllVideos', auth, getVideosFeed); // alias

module.exports = router;
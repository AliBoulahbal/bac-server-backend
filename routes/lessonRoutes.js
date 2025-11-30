const express = require('express');
const router = express.Router();
const { getAllLessons, getSingleLesson } = require('../controllers/lessonController');
const auth = require('../middleware/auth');

router.post('/getAllLessons', auth, getAllLessons);
router.post('/getSingleLesson', auth, getSingleLesson);

module.exports = router;
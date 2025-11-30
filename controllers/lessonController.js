const Lesson = require('../models/Lesson');
const Content = require('../models/Content');
const Unit = require('../models/Unit');

exports.getAllLessons = async (req, res) => {
  const { branch, subject, unit } = req.body;
  try {
    const unitDoc = await Unit.findOne({ branch, subject, name: unit });
    if (!unitDoc) return res.json([]);

    const lessons = await Lesson.find({ unitId: unitDoc._id }).sort({ order: 1 });
    res.json(lessons);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getSingleLesson = async (req, res) => {
  const { lessonId } = req.body;
  if (!lessonId) return res.status(400).json({ msg: 'Lesson ID is required' });

  try {
    const contents = await Content.find({ lessonId }).sort({ order: 1 });
    res.json(contents.length ? { content: contents } : {});
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
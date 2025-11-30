const Announcement = require('../models/Announcement');
const Content = require('../models/Content');
const Lesson = require('../models/Lesson');
const Unit = require('../models/Unit');

exports.getAnnouncements = async (req, res) => {
  const { branch } = req.body;
  if (!branch) return res.status(400).json({ msg: 'Branch is required' });

  try {
    const announcements = await Announcement.find({ branch });
    res.json({ announcements });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getVideosFeed = async (req, res) => {
  const { branch } = req.body;
  if (!branch) return res.status(400).json({ msg: 'Branch is required' });

  try {
    const units = await Unit.find({ branch }).select('_id');
    const lessonIds = (await Lesson.find({ unitId: { $in: units.map(u => u._id) } }).select('_id')).map(l => l._id);
    const videos = await Content.find({ lessonId: { $in: lessonIds }, type: 'video' }).sort({ order: 1 });
    res.json({ Videos: videos }); // conforme à la spec (majuscule)
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
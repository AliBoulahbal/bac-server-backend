const mongoose = require('mongoose');

const lessonSchema = new mongoose.Schema({
  unitId: { type: mongoose.Schema.Types.ObjectId, ref: 'Unit', required: true },
  subjectId: { type: String, required: true },
  name: { type: String, required: true },
  order: { type: Number, default: 1 }
});

module.exports = mongoose.model('Lesson', lessonSchema);
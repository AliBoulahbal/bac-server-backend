const mongoose = require('mongoose');

const contentSchema = new mongoose.Schema({
  lessonId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Lesson', 
    required: true 
  },
  type: { 
    type: String, 
    enum: ['video', 'text', 'quiz'], 
    required: true 
  },
  order: { 
    type: Number, 
    required: true 
  },
  title: { 
    type: String, 
    required: true 
  },
  data: {  // ✅ Fixed: added field name 'data'
    type: mongoose.Schema.Types.Mixed,
    required: true
  }
}, {
  timestamps: true // optional: adds createdAt/updatedAt
});

module.exports = mongoose.model('Content', contentSchema);
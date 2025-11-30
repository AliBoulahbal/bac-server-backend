const mongoose = require('mongoose');

const announcementSchema = new mongoose.Schema({
  title: { type: String, required: true },
  body: { type: String, required: true },
  branch: { type: String, required: true }
});

module.exports = mongoose.model('Announcement', announcementSchema);
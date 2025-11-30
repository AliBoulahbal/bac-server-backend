const mongoose = require('mongoose');

const unitSchema = new mongoose.Schema({
  branch: { type: String, required: true },
  subject: { type: String, required: true },
  name: { type: String, required: true },
  order: { type: Number, default: 1 }
});

module.exports = mongoose.model('Unit', unitSchema);
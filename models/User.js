const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  deviceId: { type: String, required: true, unique: true },
  userId: { type: String, default: null },
  firstName: { type: String, default: 'prénom' },
  lastName: { type: String, default: 'nom' },
  branch: { type: String, default: 'filière' },
  phone: { type: String, default: null },
  otp: { type: String, default: null },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('User', userSchema);
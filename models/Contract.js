const mongoose = require('mongoose');

const contractSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  branch: { type: String, required: true },    // ✅ obligatoire → évite 500
  startsAt: { type: Date, default: Date.now },
  endsAt: { type: Date, required: true }       // ✅ obligatoire → évite 500
});

module.exports = mongoose.model('Contract', contractSchema);
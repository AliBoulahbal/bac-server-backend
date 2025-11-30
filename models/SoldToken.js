const mongoose = require('mongoose');

const soldTokenSchema = new mongoose.Schema({
  code: {
    type: String,
    required: true,
    unique: true,
    uppercase: true,
    match: /^[A-Z0-9]{8,10}$/
  },
  branch: { type: String, required: true },    // ✅ pour Contract.branch
  expiresAt: { type: Date, required: true },   // ✅ pour EXPIRED CONTRACT
  used: { type: Boolean, default: false },
  usedByDeviceId: { type: String, default: null },
  contractId: { type: mongoose.Schema.Types.ObjectId, ref: 'Contract', default: null }
});

module.exports = mongoose.model('SoldToken', soldTokenSchema);
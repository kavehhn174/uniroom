const mongoose = require('mongoose');

const adminAlertSchema = new mongoose.Schema(
  {
    message: { type: String, required: true },
    severity: { type: String, enum: ['info', 'warning', 'critical'], default: 'info' }
  },
  { timestamps: true }
);

module.exports = mongoose.model('AdminAlert', adminAlertSchema);

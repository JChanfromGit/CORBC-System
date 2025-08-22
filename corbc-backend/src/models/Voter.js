const mongoose = require('mongoose');

const voterSchema = new mongoose.Schema({
  voterNumber: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  firstName: {
    type: String,
    required: true,
    trim: true
  },
  lastName: {
    type: String,
    required: true,
    trim: true
  },
  middleName: {
    type: String,
    trim: true
  },
  barangayId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Barangay',
    required: true
  },
  precintNumber: {
    type: String,
    required: true
  },
  address: {
    type: String,
    required: true
  }
}, {
  timestamps: true
});
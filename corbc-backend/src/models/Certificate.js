const mongoose = require('mongoose');

const certificateSchema = new mongoose.Schema({
  residentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Resident',
    required: true
  },
  barangayId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Barangay',
    required: true
  },
  certificateType: {
    type: String,
    required: true,
    enum: ['clearance', 'residency', 'indigency', 'goodMoral', 'business', 'noObjection']
  },
  purpose: {
    type: String,
    required: true,
    trim: true
  },
  additionalInfo: {
    type: Object,
    default: {}
  },
  status: {
    type: String,
    default: 'pending',
    enum: ['pending', 'processing', 'ready', 'completed', 'cancelled']
  },
  requestDate: {
    type: Date,
    default: Date.now
  },
  processedDate: {
    type: Date
  },
  completedDate: {
    type: Date
  },
  processedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'BarangayPersonnel'
  },
  queueNumber: {
    type: Number
  },
  documents: [{
    type: String
  }],
  fee: {
    type: Number,
    default: 0
  },
  rejectionReason: {
    type: String
  }
}, {
  timestamps: true
});


certificateSchema.index({ residentId: 1, status: 1 });
certificateSchema.index({ barangayId: 1, status: 1 });
certificateSchema.index({ queueNumber: 1, barangayId: 1 });

module.exports = mongoose.model('Certificate', certificateSchema);
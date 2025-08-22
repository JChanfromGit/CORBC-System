const mongoose = require('mongoose');

const notificationSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    refPath: 'userType'
  },
  userType: {
    type: String,
    required: true,
    enum: ['Resident', 'BarangayPersonnel', 'SystemAdmin']
  },
  title: {
    type: String,
    required: true,
    trim: true
  },
  message: {
    type: String,
    required: true
  },
  type: {
    type: String,
    required: true,
    enum: ['status_update', 'general', 'reminder'],
    default: 'general'
  },
  isRead: {
    type: Boolean,
    default: false
  },
  relatedResource: {
    resourceType: {
      type: String,
      enum: ['Certificate', 'User', 'Barangay']
    },
    resourceId: {
      type: mongoose.Schema.Types.ObjectId
    }
  }
}, {
  timestamps: true
});


notificationSchema.index({ userId: 1, isRead: 1 });
notificationSchema.index({ createdAt: -1 });

module.exports = mongoose.model('Notification', notificationSchema);
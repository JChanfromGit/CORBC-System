const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const barangayPersonnelSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
  },
  password: {
    type: String,
    required: true,
    minlength: 6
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
  position: {
    type: String,
    required: true,
    enum: ['Secretary', 'Treasurer', 'Clerk', 'Captain', 'Kagawad', 'Other']
  },
  barangayId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Barangay',
    required: true
  },
  role: {
    type: String,
    default: 'personnel',
    enum: ['personnel']
  },
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

barangayPersonnelSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 12);
  next();
});

// Compare password method
barangayPersonnelSchema.methods.comparePassword = async function(candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};

module.exports = mongoose.model('BarangayPersonnel', barangayPersonnelSchema);
const jwt = require('jsonwebtoken');
const { AuditLog } = require('../models');

// Generate JWT token
const generateToken = (userId, role) => {
  return jwt.sign(
    { userId, role },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN }
  );
};

// Log user actions for audit trail
const logAuditTrail = async (userId, userType, action, resourceType, resourceId, details = {}, ipAddress = null) => {
  try {
    await AuditLog.create({
      userId,
      userType,
      action,
      resourceType,
      resourceId,
      details,
      ipAddress,
      timestamp: new Date()
    });
  } catch (error) {
    console.error('Audit log error:', error);
  }
};

// Generate queue number
const generateQueueNumber = async (barangayId, Certificate) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);
  
  const count = await Certificate.countDocuments({
    barangayId,
    createdAt: { $gte: today, $lt: tomorrow }
  });
  
  return count + 1;
};

// Validate voter information
const validateVoterInfo = (voterData, residentData) => {
  const voterFullName = `${voterData.firstName} ${voterData.lastName}`.toLowerCase();
  const residentFullName = `${residentData.firstName} ${residentData.lastName}`.toLowerCase();
  
  // Basic name matching (can be enhanced with fuzzy matching)
  return voterFullName === residentFullName && 
         voterData.barangayId.toString() === residentData.barangayId.toString();
};

// Format error messages
const formatError = (error) => {
  if (error.name === 'ValidationError') {
    const messages = Object.values(error.errors).map(err => err.message);
    return `Validation Error: ${messages.join(', ')}`;
  }
  
  if (error.code === 11000) {
    const field = Object.keys(error.keyPattern)[0];
    return `${field} already exists`;
  }
  
  return error.message;
};

module.exports = {
  generateToken,
  logAuditTrail,
  generateQueueNumber,
  validateVoterInfo,
  formatError
};
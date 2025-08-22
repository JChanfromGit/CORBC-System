const jwt = require('jsonwebtoken');
const { SystemAdmin, BarangayPersonnel, Resident } = require('../models');

const getUser = async (token) => {
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const { userId, role } = decoded;
    
    let user;
    switch (role) {
      case 'admin':
        user = await SystemAdmin.findById(userId);
        break;
      case 'personnel':
        user = await BarangayPersonnel.findById(userId).populate('barangayId');
        break;
      case 'resident':
        user = await Resident.findById(userId).populate('barangayId voterMatch.voterId');
        break;
      default:
        return null;
    }
    
    if (!user || !user.isActive) {
      return null;
    }
    
    return { ...user.toObject(), role };
  } catch (error) {
    return null;
  }
};

const requireAuth = async (resolve, parent, args, context, info) => {
  if (!context.user) {
    throw new Error('Authentication required');
  }
  return resolve(parent, args, context, info);
};

const requireRole = (roles) => async (resolve, parent, args, context, info) => {
  if (!context.user) {
    throw new Error('Authentication required');
  }
  
  if (!roles.includes(context.user.role)) {
    throw new Error('Insufficient permissions');
  }
  
  return resolve(parent, args, context, info);
};

module.exports = {
  getUser,
  requireAuth,
  requireRole
};
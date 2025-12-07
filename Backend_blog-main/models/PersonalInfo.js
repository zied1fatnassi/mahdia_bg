const mongoose = require('mongoose');

const personalInfoSchema = new mongoose.Schema({
  firstName: {
    type: String,
    trim: true
  },
  lastName: {
    type: String,
    trim: true
  },
  dateOfBirth: {
    type: Date
  },
  gender: {
    type: String,
    enum: ['male', 'female', 'other', 'prefer_not_to_say']
  },
  phone: {
    type: String,
    trim: true
  },
  address: {
    street: { type: String },
    city: { type: String },
    state: { type: String },
    country: { type: String },
    zipCode: { type: String }
  },
  bio: {
    type: String,
    maxlength: 500
  },
  avatar: {
    type: String // URL to avatar image
  },
  socialLinks: {
    website: { type: String },
    twitter: { type: String },
    linkedin: { type: String },
    github: { type: String }
  },
  preferences: {
    newsletter: { type: Boolean, default: false },
    notifications: { type: Boolean, default: true }
  }
}, {
  timestamps: true
});

// Virtual for full name
personalInfoSchema.virtual('fullName').get(function() {
  return `${this.firstName || ''} ${this.lastName || ''}`.trim();
});

module.exports = mongoose.model('PersonalInfo', personalInfoSchema);

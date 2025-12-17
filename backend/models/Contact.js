const mongoose = require('mongoose');

// Define the Contact Schema
const contactSchema = new mongoose.Schema({
  // Name of the contact (required field)
  name: {
    type: String,
    required: [true, 'Name is required'],
    trim: true
  },
  
  // Phone number of the contact (required field)
  phone: {
    type: String,
    required: [true, 'Phone number is required'],
    trim: true
  },
  
  // Email of the contact (optional field)
  email: {
    type: String,
    trim: true,
    lowercase: true
  },
  
  // Tag to categorize the contact
  tag: {
    type: String,
    enum: ['Friend', 'Family', 'Work', 'Other'],
    default: 'Other'
  },
  
  // Timestamp for when the contact was created
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Create and export the Contact model
module.exports = mongoose.model('Contact', contactSchema);

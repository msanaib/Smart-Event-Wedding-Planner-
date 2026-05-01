const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  contactNumber: {
    type: String,
    required: true
  },
  address: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    required: true
  },
  orders: [
    {
      vendorId: String,
      orderDetails: String,
      // Add other order-related fields here
    }
  ]
});

module.exports = mongoose.model('User', userSchema);

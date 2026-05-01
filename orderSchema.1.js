const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  vendor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Vendor',
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
  },
  name: {
    type: String,
    required: true,
  },
  contactNumber: {
    type: String,
    required: true,
  },
  email: {
    type: String,
  },
  deliveryDate: {
    type: String,
  },
  deliveryTime: {
    type: String,
  },
  deliveryAddress: {
    type: String,
  },
  userEmail: {
    type: String,
  },
  vendorService: {
    type: String,
  },
  brand: {
    type: String,
  },
  selectedMarquee: {
    name: String,
    price: String,
  },
  selectedImage: {
    data: Buffer,
    contentType: String,
    filename: String,
  },
  selectedPhotography: {
    name: String,
    price: String,
  },
  selectedPhotographyPackage: {
    name: String,
    price: String,
    items: [
      {
        name: String,
      },
    ],
  },
  selectedCake: {
    name: String,
    price: String,
  },
  selectedDeal: {
    name: String,
    price: String,
    items: [
      {
        name: String,
      },
    ],
  },
  selectedMenuItems: {
    name: String,
    price: String,
  },
});
exports.orderSchema = orderSchema;

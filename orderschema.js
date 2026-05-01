const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  vendor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Vendor',
  },
  status: {
    type: String,
    enum: ['placed', 'accepted'],
    default: 'placed',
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
  quantity: {
    type: String,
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
  selectedHenna: {
    price: String,
    image: {
      data: Buffer,
      contentType: String,
      filename: String,
    },
  },
  selectedPhotography: {
    name: String,
    price: String,
  },
  selectedMusic: {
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
  selectedMenuItems: [
    {
      name: String,
      price: String,
    },
  ],
  selectedSalonsMenuItems: [
    {
      name: String,
      price: String,
    },
  ],
  selectedSalonsDeal: {
    name: String,
    price: String,
    items: [
      {
        name: String,
      },
    ],
  },
  selectedCar: {
    name: String,
    price: String,
    image: {
      data: Buffer,
      contentType: String,
      filename: String,
    },
  },
  selectedFlorist: {
    name: String,
    price: String,
    image: {
      data: Buffer,
      contentType: String,
      filename: String,
    },
  },
  selectedHouseClean: {
    name: String,
    price: String,
    image: {
      data: Buffer,
      contentType: String,
      filename: String,
    },
  },
  selectedCake: {
    name: String,
    price: String,
    image: {
      data: Buffer,
      contentType: String,
      filename: String,
    },
  },
  selectedCard: {
    name: String,
    price: String,
    image: {
      data: Buffer,
      contentType: String,
      filename: String,
    },
  },
  selectedDecoration: {
    price: String,
    image: {
      data: Buffer,
      contentType: String,
      filename: String,
    },
  },
});

module.exports = mongoose.model('Order', orderSchema);

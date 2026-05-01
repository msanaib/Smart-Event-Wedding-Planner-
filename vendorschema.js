const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const vendorSchema = new mongoose.Schema({
  name: String,
  contactNumber: String,
  address: String,
  email: {
    type: String,
    required: true,
    index: true,
  },
  service: String,
  startingPrice: String,
  brand: String,
  officeaddress: String,
  password: String,
  intro: String,
  previousProjects: String,
  cardType: String, // Add this line to define cardType
  cardPrice: String, // Add this line to define cardPrice
  cardImages: [{
    data: Buffer,
    contentType: String,
    filename: String,
  }],
  images: {
    type: Array,
    required: true
  },
  image: {
    data: Buffer,
    contentType: String,
    filename: String,
  },
  ratings: [
    {
      rating: Number,
    },
  ],
  reviews: [
    {
      reviewText: String,
      userEmail: String,
    },
  ],
});

vendorSchema.add({
  capacity: Number,
});

vendorSchema.add({
  servicesOffered: String,
});
vendorSchema.add({
  photographyStyle: [
    {
      name: String,
      price: String,
    },
  ],
  photographypackage: [
    {
      name: String,
      price: String,
      items: [
        {
          name: String,
        },
      ],
    },
  ],
});

vendorSchema.add({
  musicDjs: [
    {
      name: String,
      price: String,
    },
  ],
});
vendorSchema.add({
  hennaArtist: [
    {
      price: String,
      image: {
        data: Buffer,
        contentType: String,
        filename: String,
      },
    },
  ],
  hennaArtistImages: [
    {
      data: Buffer,
      contentType: String,
      filename: String,
    },
  ],
});

vendorSchema.add({
  marqueeCapacity: [
    {
      name: String,
      price: String,
    },
  ],
  marqueeDecorImages: [{
    data: Buffer,
    contentType: String,
    filename: String,
  }],
});



vendorSchema.add({
  cakesnSweets: [
    {
      name: String,
      price: String,
      image: {
        data: Buffer,
        contentType: String,
        filename: String,
      },
    },
  ],
  cakesnSweetsImages: [
    {
      data: Buffer,
      contentType: String,
      filename: String,
    },
  ],
});

vendorSchema.add({
  weddingCards: [
    {
      name: String,
      price: String,
      image: {
        data: Buffer,
        contentType: String,
        filename: String,
      },
    },
  ],
  weddingCardsImages: [
    {
      data: Buffer,
      contentType: String,
      filename: String,
    },
  ],
});

vendorSchema.add({
  carService: [
    {
      name: String,
      price: String,
      image: {
        data: Buffer,
        contentType: String,
        filename: String,
      },
    },
  ],
  carServiceImages: [
    {
      data: Buffer,
      contentType: String,
      filename: String,
    },
  ],
});

vendorSchema.add({
  florist: [
    {
      name: String,
      price: String,
      image: {
        data: Buffer,
        contentType: String,
        filename: String,
      },
    },
  ],
  floristImages: [
    {
      data: Buffer,
      contentType: String,
      filename: String,
    },
  ],
});

vendorSchema.add({
  houseClean: [
    {
      name: String,
      price: String,
      image: {
        data: Buffer,
        contentType: String,
        filename: String,
      },
    },
  ],
  houseCleanImages: [
    {
      data: Buffer,
      contentType: String,
      filename: String,
    },
  ],
});


vendorSchema.add({
  carDecor: [
    {
      price: String,
      image: {
        data: Buffer,
        contentType: String,
        filename: String,
      },
    },
  ],
  carDecorImages: [
    {
      data: Buffer,
      contentType: String,
      filename: String,
    },
  ],
});
// Additional fields for Catering vendors
vendorSchema.add({
  menu: String,
  menuItems: [
    {
      name: String,
      price: String,
    },
  ],
  deals: [
    {
      name: String,
      price: String,
      items: [
        {
          name: String,
        },
      ],
    },
  ],
});

vendorSchema.add({
  menu: String,
  salonsmenuItems: [
    {
      name: String,
      price: String,
    },
  ],
  salonsdeals: [
    {
      name: String,
      price: String,
      items: [
        {
          name: String,
        },
      ],
    },
  ],
});

module.exports = mongoose.model('Vendor', vendorSchema);


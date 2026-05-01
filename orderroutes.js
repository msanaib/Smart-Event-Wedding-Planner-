const express = require('express');
const bodyParser = require('body-parser');
const mongoose = require('mongoose');
const multer = require('multer');
const cors = require('cors');
const Order = require('./orderschema');
const Vendor = require('./vendorschema');
const PORT = process.env.PORT || 9003;

const app = express();

app.use(bodyParser.json());
app.use(cors());


const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'D:/fyp/public');
  },
  filename: function (req, file, cb) {
    cb(null, file.originalname);
  },
});

// Set up file filter
const fileFilter = (req, file, cb) => {
  const allowedFileTypes = ['image/jpeg', 'image/jpg', 'image/png'];
  if (allowedFileTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(null, false);
  }
};

// Set up multer middleware
const upload = multer({ storage: storage, fileFilter: fileFilter });


app.use(express.json());

app.use('/uploads', express.static('D:/fyp/public'));

app.post('/orders', upload.fields([{ name: 'selectedHouseClean' }, { name: 'selectedImage' }, { name: 'selectedCard' }, { name: 'selectedFlorist' }, { name: 'selectedCake' }, { name: 'selectedDecoration' }, { name: 'selectedCar' }, { name: 'selectedHenna' }]), async (req, res) => {
  console.log('Received Order Data on the Server:', req.body);
  try {
    const {
      vendorId,
      userId,
      vendorService,
      email,
      userEmail,
      brand,
      name,
      contactNumber,
      deliveryDate,
      deliveryTime,
      deliveryAddress,
      selectedMenuItems,
      selectedDeal,
      selectedSalonsDeal,
      selectedSalonsMenuItems,
      selectedMarquee,
      selectedImage,
      selectedHenna,
      selectedMusic,
      selectedPhotography,
      selectedPhotographyPackage,
      selectedCake,
      selectedCar,
      selectedFlorist,
      selectedHouseClean,
      selectedCard,
      selectedDecoration,
    } = req.body;


    console.log('Vendor Service:', vendorService);
    console.log('Email:', email);
    console.log('User Email:', userEmail);

    const quantity = vendorService === 'Wedding Cards' ? req.body.quantity : undefined;

    if (
      !vendorService ||
      !email ||
      !userEmail ||
      !brand ||
      !name ||
      !contactNumber ||
      (vendorService === 'Wedding Cards' && (quantity === undefined || isNaN(quantity))) ||
      selectedDeal === undefined ||
      selectedPhotographyPackage === undefined ||
      selectedMarquee === undefined ||
      selectedImage === undefined ||
      selectedSalonsDeal === undefined ||
      selectedSalonsMenuItems === undefined ||
      selectedHenna === undefined ||
      selectedCar === undefined ||
      selectedFlorist === undefined ||
      selectedHouseClean === undefined ||
      selectedCard === undefined ||
      selectedPhotography === undefined ||
      selectedMusic === undefined ||
      selectedMenuItems === undefined ||
      selectedDecoration === undefined ||
      selectedCake === undefined
    ) {
      return res.status(400).json({ error: 'Missing or invalid data. Please check the provided fields.' });
    }


    const order = await Order.create({
      vendor: vendorId,
      userId,
      name,
      contactNumber,
      quantity,
      email,
      userEmail,
      vendorService,
      brand,
      deliveryDate,
      deliveryTime,
      deliveryAddress,
      selectedDeal,
      selectedSalonsDeal,
      selectedSalonsMenuItems,
      selectedMenuItems,
      selectedImage,
      selectedHenna,
      selectedMusic,
      selectedMarquee,
      selectedPhotography,
      selectedPhotographyPackage,
      selectedCake,
      selectedCar,
      selectedFlorist,
      selectedHouseClean,
      selectedCard,
      selectedDecoration,
    });

    res.json(order);
  } catch (error) {
    console.error('Error creating order:', error);
    res.status(500).json({ error: 'Order creation failed' });
  }
});

app.put('/orders/:orderId', async (req, res) => {
  const { orderId } = req.params;
  const { status } = req.body;

  try {
    const updatedOrder = await Order.findByIdAndUpdate(orderId, { status }, { new: true });

    if (!updatedOrder) {
      return res.status(404).json({ error: 'Order not found' });
    }

    res.status(200).json({ message: 'Order status updated successfully', order: updatedOrder });
  } catch (error) {
    console.error('Error updating order status:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

app.get('/user/orders', async (req, res) => {
  try {
    const { email } = req.query;

    if (!email) {
      return res.status(400).json({ error: 'User email is missing in the query parameters' });
    }

    const userOrders = await Order.find({ email }); // Ensure you use userEmail here

    res.status(200).json(userOrders);
  } catch (error) {
    console.error('Error fetching user orders:', error);
    res.status(500).json({ error: 'Failed to fetch user orders' });
  }
});

app.get('/vendor/orders', async (req, res) => {
  try {
    const userEmail = req.query.email; // Change this line to use 'email'

    if (!userEmail) {
      return res.status(400).json({ error: 'User email is missing in the query parameters' });
    }

    const orders = await Order.find({ userEmail: userEmail });

    res.status(200).json(orders);
  } catch (error) {
    console.error('Error fetching vendor orders:', error);
    res.status(500).json({ error: 'Failed to fetch vendor orders' });
  }
});


app.get('/orders/withVendors', async (req, res) => {
  try {
    const ordersWithVendors = await Order.find()
      .populate('vendor') // Populate the 'vendor' field in the orders with vendor data
      .exec();

    res.status(200).json(ordersWithVendors);
  } catch (error) {
    console.error('Error fetching orders with vendors:', error);
    res.status(500).json({ error: 'Failed to fetch orders with vendors' });
  }
});


mongoose
  .connect('mongodb://127.0.0.1:27017/OrderDB', {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => {
    console.log('Database connected.');

    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.error('Error connecting to the database:', error);
  });

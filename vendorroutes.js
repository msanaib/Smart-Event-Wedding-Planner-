const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const mongoose = require('mongoose');
const multer = require('multer');
const jwt = require('jsonwebtoken');
const Vendor = require('./vendorschema');
const app = express();
const PORT = process.env.PORT || 9002;
const Order = require('./orderschema');


app.use(cors());
app.use(bodyParser.json());

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'D:/fyp/public');
  },
  filename: function (req, file, cb) {
    cb(null, file.originalname);
  },
});


const fileFilter = (req, file, cb) => {
  const allowedFileTypes = ['image/jpeg', 'image/jpg', 'image/png'];
  if (allowedFileTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(null, false);
  }
};


const upload = multer({ storage: storage, fileFilter: fileFilter });


app.use(express.json());

app.use('/uploads', express.static('D:/fyp/public'));

app.post('/vendors', upload.fields([
  { name: 'carDecorImages', maxCount: 20 },
  { name: 'hennaArtistImages', maxCount: 15 },
  { name: 'marqueeDecorImages', maxCount: 10 },
  { name: 'cakesnSweetsImages' },
  { name: 'carServiceImages' },
  { name: 'floristImages' },
  { name: 'houseCleanImages' },
  { name: 'weddingCardsImages' },
  { name: 'image' }
]), async (req, res) => {

  console.log('Received request to add items:', req.body);

  const cakesnSweetsImages = req.files['cakesnSweetsImages'] || [];
  console.log('CakesnSweets Images received:', cakesnSweetsImages);

  const weddingCardsImages = req.files['weddingCardsImages'] || [];
  console.log('Wedding Cards Images received:', weddingCardsImages);

  const carServiceImages = req.files['carServiceImages'] || [];
  console.log('Car Service Images received:', carServiceImages);

  const floristImages = req.files['floristImages'] || [];
  console.log('Florist Images received:', floristImages);

  const houseCleanImages = req.files['houseCleanImages'] || [];
  console.log('HouseClean Images received:', houseCleanImages);

  const marqueeDecorImages = req.files['marqueeDecorImages'] || [];
  console.log('Marquee Decor Images received:', marqueeDecorImages);

  const hennaArtistImages = req.files['hennaArtistImages'] || [];
  console.log('Henna Artist Images received:', hennaArtistImages);

  const carDecorImages = req.files['carDecorImages'] || [];
  console.log('Car Decor Images received:', carDecorImages);

  try {
    const {
      name, contactNumber, address, email, service, startingPrice, brand, officeaddress,
      password, intro, previousProjects, rating } = req.body;

    let vendorData = {
      name, contactNumber, address, email, service, startingPrice, brand, officeaddress, password, intro, previousProjects, rating,
      image: {
        data: req.files['image'][0]?.buffer,
        contentType: req.files['image'][0]?.mimetype,
        filename: req.files['image'][0]?.originalname,
      },
      cakesnSweetsImages: cakesnSweetsImages.map(file => ({
        data: file.buffer,
        contentType: file.mimetype,
        filename: file.originalname,
      })),
      weddingCardsImages: weddingCardsImages.map(file => ({
        data: file.buffer,
        contentType: file.mimetype,
        filename: file.originalname,
      })),
      carServiceImages: carServiceImages.map(file => ({
        data: file.buffer,
        contentType: file.mimetype,
        filename: file.originalname,
      })),
      floristImages: floristImages.map(file => ({
        data: file.buffer,
        contentType: file.mimetype,
        filename: file.originalname,
      })),
      houseCleanImages: houseCleanImages.map(file => ({
        data: file.buffer,
        contentType: file.mimetype,
        filename: file.originalname,
      })),
      carDecorImages: carDecorImages.map(file => ({
        data: file.buffer,
        contentType: file.mimetype,
        filename: file.originalname,
      })),
      marqueeDecorImages: marqueeDecorImages.map(file => ({
        data: file.buffer,
        contentType: file.mimetype,
        filename: file.originalname,
      })),
      hennaArtistImages: hennaArtistImages.map(file => ({
        data: file.buffer,
        contentType: file.mimetype,
        filename: file.originalname,
      })),
    };

    if (service === 'Marquees') {
      const { marqueeCapacity, menuItems, deals } = req.body;
      vendorData = { ...vendorData, marqueeCapacity, menuItems, deals };
    } else if (service === 'Catering') {
      const { menuItems, deals } = req.body;
      vendorData = { ...vendorData, menuItems, deals };
    } else if (service === 'Salons') {
      const { salonsmenuItems, salonsdeals } = req.body;
      vendorData = { ...vendorData, salonsmenuItems, salonsdeals };
    } else if (service === 'Photographers') {
      const { photographyStyle, photographypackage } = req.body;
      vendorData = { ...vendorData, photographyStyle, photographypackage };
    } else if (service === 'Music') {
      const { musicDjs } = req.body;
      vendorData = { ...vendorData, musicDjs };
    } else if (service === 'Cakes & Sweets') {
      const { cakesnSweets } = req.body;
      vendorData = { ...vendorData, cakesnSweets };
    } else if (service === 'Wedding Cards') {
      const { weddingCards } = req.body;
      vendorData = { ...vendorData, weddingCards };
    } else if (service === 'Car Service') {
      const { carService } = req.body;
      vendorData = { ...vendorData, carService };
    } else if (service === 'Florist') {
      const { florist } = req.body;
      vendorData = { ...vendorData, florist };
    } else if (service === 'House Clean') {
      const { houseClean } = req.body;
      vendorData = { ...vendorData, houseClean };
    } else if (service === 'Car Decor') {
      const { carDecor } = req.body;
      vendorData = { ...vendorData, carDecor };
    } else if (service === 'Henna Artist') {
      const { hennaArtist } = req.body;
      vendorData = { ...vendorData, hennaArtist };
    }

    console.log('Henna Artist Images:', req.files && req.files['hennaArtistImages']);
    const hennaArtist = req.body.hennaArtist || [];

    vendorData.hennaArtist = hennaArtist.map((henna, index) => ({
      price: henna.price,
      image: {
        data: hennaArtistImages[index]?.buffer,
        contentType: hennaArtistImages[index]?.mimetype,
        filename: hennaArtistImages[index]?.originalname,
      },
    }));

    console.log('Car Decor Images:', req.files && req.files['carDecorImages']);
    const carDecor = req.body.carDecor || [];

    vendorData.carDecor = carDecor.map((car, index) => ({
      price: car.price,
      image: {
        data: carDecorImages[index]?.buffer,
        contentType: carDecorImages[index]?.mimetype,
        filename: carDecorImages[index]?.originalname,
      },
    }));

    console.log('CakesnSweets Images:', req.files && req.files['cakesnSweetsImages']);
    const cakesnSweets = req.body.cakesnSweets || [];

    vendorData.cakesnSweets = cakesnSweets.map((cake, index) => ({
      name: cake.name,
      price: cake.price,
      image: {
        data: cakesnSweetsImages[index]?.buffer,
        contentType: cakesnSweetsImages[index]?.mimetype,
        filename: cakesnSweetsImages[index]?.originalname,
      },
    }));

    console.log('Wedding Cards Images:', req.files && req.files['weddingCardsImages']);
    const weddingCards = req.body.weddingCards || [];

    vendorData.weddingCards = weddingCards.map((cake, index) => ({
      name: cake.name,
      price: cake.price,
      image: {
        data: weddingCardsImages[index]?.buffer,
        contentType: weddingCardsImages[index]?.mimetype,
        filename: weddingCardsImages[index]?.originalname,
      },
    }));


    console.log('Car Serice Images:', req.files && req.files['carServiceImages']);
    const carService = req.body.carService || [];

    vendorData.carService = carService.map((carservice, index) => ({
      name: carservice.name,
      price: carservice.price,
      image: {
        data: carServiceImages[index]?.buffer,
        contentType: carServiceImages[index]?.mimetype,
        filename: carServiceImages[index]?.originalname,
      },
    }));

    console.log('Florist Images:', req.files && req.files['floristImages']);
    const florist = req.body.florist || [];

    vendorData.florist = florist.map((florist, index) => ({
      name: florist.name,
      price: florist.price,
      image: {
        data: floristImages[index]?.buffer,
        contentType: floristImages[index]?.mimetype,
        filename: floristImages[index]?.originalname,
      },
    }));

    console.log('House Clean Images:', req.files && req.files['houseCleanImages']);
    const houseClean = req.body.houseClean || [];

    vendorData.houseClean = houseClean.map((houseClean, index) => ({
      name: houseClean.name,
      price: houseClean.price,
      image: {
        data: houseCleanImages[index]?.buffer,
        contentType: houseCleanImages[index]?.mimetype,
        filename: houseCleanImages[index]?.originalname,
      },
    }));

    const marqueeCapacity = req.body.marqueeCapacity || [];
    vendorData.marqueeCapacity = marqueeCapacity.map((capacity) => ({ name: capacity.name, price: capacity.price }));

    const photographyStyle = req.body.photographyStyle || [];
    vendorData.photographyStyle = photographyStyle.map((photography) => ({ name: photography.name, price: photography.price }));

    const photographypackage = req.body.photographypackage || [];
    vendorData.photographypackage = photographypackage.map((photographypackage) => ({
      name: photographypackage.name,
      price: photographypackage.price,
      items: photographypackage.items.map((item) => ({ name: item.name })),
    }));

    const musicDjs = req.body.musicDjs || [];
    vendorData.musicDjs = musicDjs.map((music) => ({ name: music.name, price: music.price }));

    const menuItems = req.body.menuItems || [];
    vendorData.menuItems = menuItems.map((item) => ({ name: item.name, price: item.price }));

    const deals = req.body.deals || [];
    vendorData.deals = deals.map((deal) => ({
      name: deal.name,
      price: deal.price,
      items: deal.items.map((item) => ({ name: item.name })),
    }));

    const salonsmenuItems = req.body.salonsmenuItems || [];
    vendorData.salonsmenuItems = salonsmenuItems.map((salonsitem) => ({ name: salonsitem.name, price: salonsitem.price }));

    const salonsdeals = req.body.salonsdeals || [];
    vendorData.salonsdeals = salonsdeals.map((salonsdeal) => ({
      name: salonsdeal.name,
      price: salonsdeal.price,
      items: salonsdeal.items.map((item) => ({ name: item.name })),
    }));

    console.log('Final Vendor Data:', vendorData);
    //const existingVendor = await Vendor.findOne({ email });

    ///if (existingVendor) {
    // return res.status(400).json({ error: 'Vendor with this email already exists' });}

    const savedVendor = await Vendor.create(vendorData);

    console.log('File saved successfully in the uploads directory!');
    res.json(savedVendor);
  } catch (error) {
    console.error('Error during vendor creation:', error);
    res.status(500).json({ error: 'Vendor creation failed' });
  }
});

app.post('/vendors/additems', upload.fields([{ name: 'carServiceImages' },
{ name: 'carDecorImages' }, { name: 'hennaArtistImages' }, { name: 'houseCleanImages' }, { name: 'weddingCardsImages' },
{ name: 'marqueeDecorImages' }, { name: 'cakesnSweetsImages' },
{ name: 'floristimages' },]), async (req, res) => {
  console.log('Received request to add items:', req.body);
  try {
    const { email } = req.query;
    const floristData = req.body.florist;
    const cakesnSweetsData = req.body.cakesnSweets;
    const weddingCardsData = req.body.weddingCards;
    const photographyStyleData = req.body.photographyStyle;
    const marqueeCapacityData = req.body.marqueeCapacity;
    const salonsdealData = req.body.salonsdeals;
    const photographypackageData = req.body.photographypackage;
    const musicDjsData = req.body.musicDjs;
    const salonsmenuItemsData = req.body.salonsmenuItems;
    const dealsData = req.body.deals;
    const menuItemsData = req.body.menuItems;
    const houseCleanData = req.body.houseClean;
    const carServiceData = req.body.carService;
    const carDecorData = req.body.carDecor;
    const hennaArtistData = req.body.hennaArtist;
    const floristImages = req.files.floristimages;
    const cakesnSweetsImages = req.files.cakesnSweetsImages;
    const marqueeDecorImages = req.files['marqueeDecorImages'] || [];
    const weddingCardsImages = req.files.weddingCardsImages;
    const houseCleanImages = req.files.houseCleanImages;
    const carServiceImages = req.files.carServiceImages;
    const carDecorImages = req.files.carDecorImages;
    const hennaArtistImages = req.files.hennaArtistImages;

    const existingVendor = await Vendor.findOne({ email });

    if (!existingVendor) {
      return res.status(404).json({ error: 'Vendor not found' });
    }

    if (floristData && floristImages) {
      const newFlorists = floristData.map((florist, index) => {
        const imageBuffer = floristImages[index]?.buffer;
        const contentType = floristImages[index]?.mimetype;
        const filename = floristImages[index]?.originalname;

        return {
          name: florist.name,
          price: florist.price,
          image: {
            data: imageBuffer ? imageBuffer.toString('base64') : null,
            contentType,
            filename,
          },
        };
      });

      existingVendor.florist.push(...newFlorists);
    }

    if (cakesnSweetsData && cakesnSweetsImages) {
      const newCakesnSweets = cakesnSweetsData.map((cakesnSweets, index) => {
        const imageBuffer = cakesnSweetsImages[index]?.buffer;
        const contentType = cakesnSweetsImages[index]?.mimetype;
        const filename = cakesnSweetsImages[index]?.originalname;

        return {
          name: cakesnSweets.name,
          price: cakesnSweets.price,
          image: {
            data: imageBuffer ? imageBuffer.toString('base64') : null,
            contentType,
            filename,
          },
        };
      });

      existingVendor.cakesnSweets.push(...newCakesnSweets);
    }

    if (photographypackageData) {
      const newPhotographypackageData = photographypackageData.map((photographypackage) => {
        return {
          name: photographypackage.name,
          price: photographypackage.price,
          items: photographypackage.items.map((item) => ({ name: item.name })),
        };
      });

      existingVendor.photographypackage.push(...newPhotographypackageData);
    }

    if (salonsdealData) {
      const newSalonsDeal = salonsdealData.map((salonsdeals) => {
        return {
          name: salonsdeals.name,
          price: salonsdeals.price,
          items: salonsdeals.items.map((item) => ({ name: item.name })),
        };
      });

      existingVendor.salonsdeals.push(...newSalonsDeal);
    }

    if (salonsmenuItemsData) {
      const newSalonsmenuItems = salonsmenuItemsData.map((salonsmenuItems, index) => {
        return {
          name: salonsmenuItems.name,
          price: salonsmenuItems.price,
        };
      });

      existingVendor.salonsmenuItems.push(...newSalonsmenuItems);
    }

    if (photographyStyleData) {
      const newPhotographyStyle = photographyStyleData.map((photographyStyle, index) => {
        return {
          name: photographyStyle.name,
          price: photographyStyle.price,
        };
      });

      existingVendor.photographyStyle.push(...newPhotographyStyle);
    }

    if (musicDjsData) {
      const newMusicDjs = musicDjsData.map((musicDjs) => ({
        name: musicDjs.name,
        price: musicDjs.price,
      }));

      existingVendor.musicDjs.push(...newMusicDjs);
    }

    if (dealsData) {
      const newDeals = dealsData.map((deals) => {
        return {
          name: deals.name,
          price: deals.price,
          items: deals.items.map((item) => ({ name: item.name })),
        };
      });

      existingVendor.deals.push(...newDeals);
    }

    if (menuItemsData) {
      const newmenuItems = menuItemsData.map((menuItems, index) => {
        return {
          name: menuItems.name,
          price: menuItems.price,
        };
      });

      existingVendor.menuItems.push(...newmenuItems);
    }

    if (marqueeCapacityData) {
      const newMarqueeCapacity = marqueeCapacityData.map((marqueeCapacity, index) => {
        return {
          name: marqueeCapacity.name,
          price: marqueeCapacity.price,
        };
      });

      existingVendor.marqueeCapacity.push(...newMarqueeCapacity);
    }

    if (marqueeDecorImages) {
      const newMarqueeDecorImages = marqueeDecorImages.map(file => ({
        data: file.buffer,
        contentType: file.mimetype,
        filename: file.originalname,
      }));

      existingVendor.marqueeDecorImages.push(...newMarqueeDecorImages);
    }

    if (weddingCardsData && weddingCardsImages) {
      const newWeddingCards = weddingCardsData.map((weddingCards, index) => {
        const imageBuffer = weddingCardsImages[index]?.buffer;
        const contentType = weddingCardsImages[index]?.mimetype;
        const filename = weddingCardsImages[index]?.originalname;

        return {
          name: weddingCards.name,
          price: weddingCards.price,
          image: {
            data: imageBuffer ? imageBuffer.toString('base64') : null,
            contentType,
            filename,
          },
        };
      });

      existingVendor.weddingCards.push(...newWeddingCards);
    }

    if (houseCleanData && houseCleanImages) {
      const newHouseClean = houseCleanData.map((houseClean, index) => {
        const imageBuffer = houseCleanImages[index]?.buffer;
        const contentType = houseCleanImages[index]?.mimetype;
        const filename = houseCleanImages[index]?.originalname;

        return {
          name: houseClean.name,
          price: houseClean.price,
          image: {
            data: imageBuffer ? imageBuffer.toString('base64') : null,
            contentType,
            filename,
          },
        };
      });

      existingVendor.houseClean.push(...newHouseClean);
    }

    if (carServiceData && carServiceImages) {
      const newCarService = carServiceData.map((carService, index) => {
        const imageBuffer = carServiceImages[index]?.buffer;
        const contentType = carServiceImages[index]?.mimetype;
        const filename = carServiceImages[index]?.originalname;

        return {
          name: carService.name,
          price: carService.price,
          image: {
            data: imageBuffer ? imageBuffer.toString('base64') : null,
            contentType,
            filename,
          },
        };
      });

      existingVendor.carService.push(...newCarService);
    }

    if (carDecorData && carDecorImages) {
      const newCarDecor = carDecorData.map((carDecor, index) => {
        const imageBuffer = carDecorImages[index]?.buffer;
        const contentType = carDecorImages[index]?.mimetype;
        const filename = carDecorImages[index]?.originalname;

        return {
          price: carDecor.price,
          image: {
            data: imageBuffer ? imageBuffer.toString('base64') : null,
            contentType,
            filename,
          },
        };
      });

      existingVendor.carDecor.push(...newCarDecor);
    }

    if (hennaArtistData && hennaArtistImages) {
      const newHennaArtist = hennaArtistData.map((hennaArtist, index) => {
        const imageBuffer = hennaArtistImages[index]?.buffer;
        const contentType = hennaArtistImages[index]?.mimetype;
        const filename = hennaArtistImages[index]?.originalname;

        return {
          price: hennaArtist.price,
          image: {
            data: imageBuffer ? imageBuffer.toString('base64') : null,
            contentType,
            filename,
          },
        };
      });

      existingVendor.hennaArtist.push(...newHennaArtist);
    }

    const updatedVendor = await existingVendor.save();



    //console.log('Updated Vendor Data:', updatedVendor);

    res.status(200).json({ message: 'Data added successfully', vendor: updatedVendor });
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

app.delete('/vendors/deleteImage', async (req, res) => {
  const { email, imageIndex, imageType } = req.body;

  try {
    const existingVendor = await Vendor.findOne({ email });

    if (!existingVendor) {
      return res.status(404).json({ error: 'Vendor not found' });
    }

    let imagesArray;
    let itemArray;

    switch (imageType) {
      case 'marqueeDecor':
        imagesArray = existingVendor.marqueeDecorImages;
        itemArray = existingVendor.marqueeDecorItems;
        break;
      case 'weddingCards':
        imagesArray = existingVendor.weddingCardsImages;
        itemArray = existingVendor.weddingCards;
        break;
      case 'cakesnSweets':
        imagesArray = existingVendor.cakesnSweetsImages;
        itemArray = existingVendor.cakesnSweets;
        break;
      case 'carDecor':
        imagesArray = existingVendor.carDecorImages;
        itemArray = existingVendor.carDecor;
        break;
      case 'carService':
        imagesArray = existingVendor.carServiceImages;
        itemArray = existingVendor.carService;
        break;
      case 'florist':
        imagesArray = existingVendor.floristImages;
        itemArray = existingVendor.florist;
        break;
      case 'houseClean':
        imagesArray = existingVendor.houseCleanImages;
        itemArray = existingVendor.houseClean;
        break;
      case 'hennaArtist':
        imagesArray = existingVendor.hennaArtistImages;
        itemArray = existingVendor.hennaArtist;
        break;

      default:
        return res.status(400).json({ error: 'Invalid image type' });
    }

    imagesArray.splice(imageIndex, 1);
    if (itemArray && itemArray.length > imageIndex) {
      itemArray.splice(imageIndex, 1);
    }

    const updatedVendor = await existingVendor.save();

    res.status(200).json({ message: 'Image and item deleted successfully', vendor: updatedVendor });
  } catch (error) {
    console.error('Error deleting image and item:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

app.delete('/vendors/deleteDeal', async (req, res) => {
  const { email, dealIndex } = req.body;

  try {
    const existingVendor = await Vendor.findOne({ email });

    if (!existingVendor) {
      return res.status(404).json({ error: 'Vendor not found' });
    }

    existingVendor.deals.splice(dealIndex, 1);
    existingVendor.salonsdeals.splice(dealIndex, 1);
    existingVendor.photographypackage.splice(dealIndex, 1);


    const updatedVendor = await existingVendor.save();

    res.status(200).json({ message: 'Deal deleted successfully', vendor: updatedVendor });
  } catch (error) {
    console.error('Error deleting deal:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

app.delete('/vendors/deleteMenuItem', async (req, res) => {
  const { email, menuItemIndex } = req.body;

  try {
    const existingVendor = await Vendor.findOne({ email });

    if (!existingVendor) {
      return res.status(404).json({ error: 'Vendor not found' });
    }

    existingVendor.menuItems.splice(menuItemIndex, 1);
    existingVendor.salonsmenuItems.splice(menuItemIndex, 1);
    existingVendor.photographyStyle.splice(menuItemIndex, 1);
    existingVendor.marqueeCapacity.splice(menuItemIndex, 1);
    existingVendor.musicDjs.splice(menuItemIndex, 1);

    const updatedVendor = await existingVendor.save();

    res.status(200).json({ message: 'Menu item deleted successfully', vendor: updatedVendor });
  } catch (error) {
    console.error('Error deleting menu item:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});




app.get('/vendors', async (req, res) => {
  try {
    const vendors = await Vendor.find();
    res.status(200).json(vendors);
  } catch (error) {
    console.error('Error during fetching vendors:', error);
    res.status(500).json({ error: 'Error fetching vendors' });
  }
});

app.post('/vendors/:id/saveRating', async (req, res) => {
  try {
    const { id } = req.params;
    const { rating } = req.body;

    const vendor = await Vendor.findById(id);

    if (!vendor) {
      return res.status(404).json({ error: 'Vendor not found' });
    }

    vendor.ratings.push({
      rating,
    });

    await vendor.save();

    res.status(200).json({ message: 'Rating saved successfully' });
  } catch (error) {
    console.error('Error saving rating:', error);
    res.status(500).json({ error: 'Failed to save rating' });
  }
});


app.post('/vendors/:id/saveReview', async (req, res) => {
  console.log('Received request to add items:', req.body);
  try {
    const { id } = req.params;
    const { reviewText, userEmail } = req.body;

    const vendor = await Vendor.findById(id);

    if (!vendor) {
      return res.status(404).json({ error: 'Vendor not found' });
    }

    vendor.reviews.push({
      reviewText,
      userEmail,
    });

    console.log('After push:', vendor.reviews);

    await vendor.save();
    res.status(200).json({ message: 'Review saved successfully' });
  } catch (error) {
    console.error('Error saving review:', error);
    res.status(500).json({ error: 'Failed to save review' });
  }
});


app.get('/vendors/:id/reviews', async (req, res) => {
  try {
    const { id } = req.params;

    const vendor = await Vendor.findById(id);

    if (!vendor) {
      return res.status(404).json({ error: 'Vendor not found' });
    }

    const reviews = vendor.reviews;

    res.status(200).json(reviews);
  } catch (error) {
    console.error('Error fetching reviews:', error);
    res.status(500).json({ error: 'Failed to fetch reviews' });
  }
});


app.get('/vendors/:vendorId/orders', async (req, res) => {
  try {
    const vendorId = req.params.vendorId;
    const orders = await Order.find({ vendor: vendorId });

    res.status(200).json(orders);
  } catch (error) {
    console.error('Error fetching vendor orders:', error);
    res.status(500).json({ error: 'Failed to fetch vendor orders' });
  }
});


app.post('/vendors/login', async (req, res) => {
  const { email, password } = req.body;

  const vendor = await Vendor.findOne({ email: email.toLowerCase() });

  if (!vendor || vendor.password !== password) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }

  const token = jwt.sign({ vendorId: vendor._id }, 'yourSecretKey', {
    expiresIn: '1h',
  });

  console.log('Request Body:', req.body);
  console.log('Vendor found:', vendor);

  res.status(200).json({ token });
});




app.get('/vendors/orders', async (req, res) => {
  try {

    const vendors = await Vendor.find();

    const vendorsWithOrders = [];

    for (const vendor of vendors) {

      console.log('Vendor Name:', vendor.name);

      const orders = await Order.find({ vendor: vendor._id });

      console.log('Order Count:', orders.length);

      const vendorInfo = {
        vendor,
        orders,
      };

      vendorsWithOrders.push(vendorInfo);
    }

    res.status(200).json(vendorsWithOrders);
  } catch (error) {
    console.error('Error during fetching vendors with orders:', error);
    res.status(500).json({ error: 'Failed to fetch vendors with orders' });
  }
});


app.get('/vendors/count', async (req, res) => {
  try {
    const count = await Vendor.countDocuments({});
    res.status(200).json({ count });
  } catch (error) {
    console.error('Error counting vendors:', error);
    res.status(500).json({ error: 'Error counting vendors' });
  }
});




app.get("/vendors/:id", async (req, res) => {
  try {
    const id = req.params.id;

    const vendor = await Vendor.findById(id);

    if (vendor) {
      res.json(vendor);
    } else {
      res.sendStatus(404);
    }
  } catch (error) {
    console.error('Error during fetching a vendor:', error);
    res.status(500).json({ error: 'Failed to fetch vendor' });
  }
});


app.delete("/vendors/:id", async (req, res) => {
  try {
    const id = req.params.id;

    const deletedVendor = await Vendor.findByIdAndDelete(id);

    if (deletedVendor) {
      res.json({ msg: "Vendor Deleted", deletedVendor: deletedVendor });
    } else {
      res.sendStatus(404);
    }
  } catch (error) {
    console.error('Error during deleting vendor:', error);
    res.status(500).json({ error: 'Deletion failed' });
  }
});

app.get('/vendors', async (req, res) => {
  const { email } = req.query;

  try {
    const vendor = await Vendor.findOne({ email });
    if (vendor) {
      res.json({ vendor });
    } else {
      res.status(404).json({ error: 'Vendor not found' });
    }
  } catch (error) {
    console.error('Error during fetching a vendor:', error);
    res.status(500).json({ error: 'Failed to fetch vendor' });
  }
});

mongoose.connect('mongodb://127.0.0.1:27017/VendorDB', {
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
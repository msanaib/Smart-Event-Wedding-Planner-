import React, { useState } from "react";
import { Link } from 'react-router-dom';
import { useNavigate } from "react-router-dom";
import Axios from "axios";
import "./register.css";

function RegistrationVendor({ setVendorService }) {
  const [vendorData, setVendorData] = useState({
    name: "",
    contactNumber: "",
    email: "",
    address: "",
    service: "Marquees",
    startingPrice: "",
    intro: "",
    previousProjects: "",
    image: null,
    password: "",
    confirmPassword: "",
    brand: "",
    officeaddress: "",
    capacity: "", // For Marquees vendors
    servicesOffered: "", // For Salons vendors
    photographyStyle: [{ name: "", price: "" }],
    photographypackage: [{ name: "", price: "", items: [{ name: "" }] }],
    musicDjs: [{ name: "", price: "" }], // For Photographers vendors
    marqueeCapacity: [{ name: "", price: "" }],
    marqueeDecorImages: [],
    hennaArtist: [{ name: "", price: "" }],
    hennaArtistImages: [],
    menuItems: [{ name: "", price: "" }], // For Catering vendors (menu items)
    cakesnSweets: [{ name: "", price: "" }],
    cakesnSweetsImages: [],
    weddingCards: [{ name: "", price: "" }],
    weddingCardsImages: [],
    carDecor: [{ name: "", price: "" }],
    carDecorImages: [],
    carService: [{ name: "", price: "" }],
    carServiceImages: [],
    florist: [{ name: "", price: "" }],
    floristImages: [],
    houseClean: [{ name: "", price: "" }],
    houseCleanImages: [],
    deals: [{ name: "", price: "", items: [{ name: "" }] }],
    salonsmenuItems: [{ name: "", price: "" }],
    salonsdeals: [{ name: "", price: "", items: [{ name: "" }] }],
    dealItems: [],
    dealPrices: [],
    standardCards: [],
    premiumCards: [],
  });

  const navigate = useNavigate();

  const handleImageUpload = (e) => {
    const image = e.target.files[0];

    setVendorData({
      ...vendorData,
      image: image,
    });
  };

  const handleServiceChange = (e) => {
    const service = e.target.value;
    setVendorService(service);
    setVendorData({ ...vendorData, service });
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;

    setVendorData({
      ...vendorData,
      [name]: value,
    });
  };



  const handleSalonsDealChange = (e, dealIndex) => {
    const updatedSalonsDeals = [...vendorData.salonsdeals];
    updatedSalonsDeals[dealIndex].name = e.target.value;

    if (!Array.isArray(updatedSalonsDeals[dealIndex].items)) {
      updatedSalonsDeals[dealIndex].items = [];
    }

    setVendorData({ ...vendorData, salonsdeals: updatedSalonsDeals });
  };

  const handleSalonsDealItemChange = (e, dealIndex, itemIndex) => {
    const updatedSalonsDeals = [...vendorData.salonsdeals];
    const updatedSalonsItems = [...updatedSalonsDeals[dealIndex].items];
    updatedSalonsItems[itemIndex].name = e.target.value;
    setVendorData({ ...vendorData, salonsdeals: updatedSalonsDeals });
  };

  const handleSalonsDealPriceChange = (e, dealIndex) => {
    const updatedSalonsDealPrices = [...vendorData.dealPrices];
    updatedSalonsDealPrices[dealIndex] = e.target.value;
    setVendorData({ ...vendorData, dealPrices: updatedSalonsDealPrices });
  };


  const handleAddSalonsDeal = () => {
    const updatedSalonsDeals = [...vendorData.salonsdeals];
    updatedSalonsDeals.push({ name: "", price: "", items: [{ name: "" }] });
    setVendorData({ ...vendorData, salonsdeals: updatedSalonsDeals });
  };

  const handleAddSalonsDealItem = (dealIndex) => {
    const updatedSalonsDeals = [...vendorData.salonsdeals];
    const updatedSalonsItems = [...updatedSalonsDeals[dealIndex].items];
    updatedSalonsItems.push({ name: "" });
    updatedSalonsDeals[dealIndex].items = updatedSalonsItems;
    setVendorData({ ...vendorData, salonsdeals: updatedSalonsDeals });
  };

  const handleRemoveSalonsDeal = (dealIndex) => {
    const updatedSalonsDeals = [...vendorData.salonsdeals];
    updatedSalonsDeals.splice(dealIndex, 1);
    setVendorData({ ...vendorData, salonsdeals: updatedSalonsDeals });
  };

  const handleSalonsMenuItemChange = (e, index) => {
    const updatedSalonsMenuItems = [...vendorData.salonsmenuItems];
    updatedSalonsMenuItems[index].name = e.target.value;
    setVendorData({ ...vendorData, salonsmenuItems: updatedSalonsMenuItems });
  };

  const handleSalonsMenuItemPriceChange = (e, index) => {
    const updatedSalonsMenuItems = [...vendorData.salonsmenuItems];
    updatedSalonsMenuItems[index].price = e.target.value;
    setVendorData({ ...vendorData, salonsmenuItems: updatedSalonsMenuItems });
  };

  const handleAddSalonsMenuItem = () => {
    const updatedSalonsMenuItems = [...vendorData.salonsmenuItems];
    updatedSalonsMenuItems.push({ name: "", price: "" });
    setVendorData({ ...vendorData, salonsmenuItems: updatedSalonsMenuItems });
  };

  const handleRemoveSalonsMenuItem = (index) => {
    const updatedSalonsMenuItems = [...vendorData.salonsmenuItems];
    updatedSalonsMenuItems.splice(index, 1);
    setVendorData({ ...vendorData, salonsmenuItems: updatedSalonsMenuItems });
  };








  const handlePhotographyPackageChange = (e, dealIndex) => {
    const updatedPhotographyPackage = [...vendorData.photographypackage];
    updatedPhotographyPackage[dealIndex].name = e.target.value;

    if (!Array.isArray(updatedPhotographyPackage[dealIndex].items)) {
      updatedPhotographyPackage[dealIndex].items = [];
    }

    setVendorData({ ...vendorData, photographypackage: updatedPhotographyPackage });
  };

  const handlePhotographyPackageItemChange = (e, dealIndex, itemIndex) => {
    const updatedPhotographyPackage = [...vendorData.photographypackage];
    const updatedItems = [...updatedPhotographyPackage[dealIndex].items];
    updatedItems[itemIndex].name = e.target.value;
    setVendorData({ ...vendorData, photographypackage: updatedPhotographyPackage });
  };

  const handlePhotographyPackagePriceChange = (e, dealIndex) => {
    const updatedDealPrices = [...vendorData.dealPrices];
    updatedDealPrices[dealIndex] = e.target.value;
    setVendorData({ ...vendorData, dealPrices: updatedDealPrices });
  };


  const handleAddPhotographyPackage = () => {
    const updatedPhotographyPackage = [...vendorData.photographypackage];
    updatedPhotographyPackage.push({ name: "", price: "", items: [{ name: "" }] });
    setVendorData({ ...vendorData, photographypackage: updatedPhotographyPackage });
  };

  const handleAddPhotographyPackageItem = (dealIndex) => {
    const updatedPhotographyPackage = [...vendorData.photographypackage];
    const updatedItems = [...updatedPhotographyPackage[dealIndex].items];
    updatedItems.push({ name: "" });
    updatedPhotographyPackage[dealIndex].items = updatedItems;
    setVendorData({ ...vendorData, photographypackage: updatedPhotographyPackage });
  };

  const handleRemovePhotographyPackage = (dealIndex) => {
    const updatedPhotographyPackage = [...vendorData.photographypackage];
    updatedPhotographyPackage.splice(dealIndex, 1);
    setVendorData({ ...vendorData, photographypackage: updatedPhotographyPackage });
  };



  const handleDealChange = (e, dealIndex) => {
    const updatedDeals = [...vendorData.deals];
    updatedDeals[dealIndex].name = e.target.value;

    if (!Array.isArray(updatedDeals[dealIndex].items)) {
      updatedDeals[dealIndex].items = [];
    }

    setVendorData({ ...vendorData, deals: updatedDeals });
  };

  const handleDealItemChange = (e, dealIndex, itemIndex) => {
    const updatedDeals = [...vendorData.deals];
    const updatedItems = [...updatedDeals[dealIndex].items];
    updatedItems[itemIndex].name = e.target.value;
    setVendorData({ ...vendorData, deals: updatedDeals });
  };

  const handleDealPriceChange = (e, dealIndex) => {
    const updatedDealPrices = [...vendorData.dealPrices];
    updatedDealPrices[dealIndex] = e.target.value;
    setVendorData({ ...vendorData, dealPrices: updatedDealPrices });
  };


  const handleAddDeal = () => {
    const updatedDeals = [...vendorData.deals];
    updatedDeals.push({ name: "", price: "", items: [{ name: "" }] });
    setVendorData({ ...vendorData, deals: updatedDeals });
  };

  const handleAddDealItem = (dealIndex) => {
    const updatedDeals = [...vendorData.deals];
    const updatedItems = [...updatedDeals[dealIndex].items];
    updatedItems.push({ name: "" });
    updatedDeals[dealIndex].items = updatedItems;
    setVendorData({ ...vendorData, deals: updatedDeals });
  };

  const handleRemoveDeal = (dealIndex) => {
    const updatedDeals = [...vendorData.deals];
    updatedDeals.splice(dealIndex, 1);
    setVendorData({ ...vendorData, deals: updatedDeals });
  };

  const handleMenuItemChange = (e, index) => {
    const updatedMenuItems = [...vendorData.menuItems];
    updatedMenuItems[index].name = e.target.value;
    setVendorData({ ...vendorData, menuItems: updatedMenuItems });
  };

  const handleMenuItemPriceChange = (e, index) => {
    const updatedMenuItems = [...vendorData.menuItems];
    updatedMenuItems[index].price = e.target.value;
    setVendorData({ ...vendorData, menuItems: updatedMenuItems });
  };

  const handleAddMenuItem = () => {
    const updatedMenuItems = [...vendorData.menuItems];
    updatedMenuItems.push({ name: "", price: "" });
    setVendorData({ ...vendorData, menuItems: updatedMenuItems });
  };

  const handleRemoveMenuItem = (index) => {
    const updatedMenuItems = [...vendorData.menuItems];
    updatedMenuItems.splice(index, 1);
    setVendorData({ ...vendorData, menuItems: updatedMenuItems });
  };




  const [cakesnSweetsImages, setCakesnSweetsImages] = useState([]);

  const handleCakesnSweetsImageChange = (e, index) => {
    const files = e.target.files;
    const updatedImages = [...vendorData.cakesnSweetsImages];

    if (files.length > 0) {
      updatedImages[index] = files[0]; // Store the file object
    } else {
      updatedImages[index] = null; // Clear the image if no file is selected
    }

    setVendorData((prevData) => ({
      ...prevData,
      cakesnSweetsImages: updatedImages,
    }));
  };



  const handleCakesnSweetsChange = (e, index) => {
    const updatedCakesnSweets = [...vendorData.cakesnSweets];
    updatedCakesnSweets[index].name = e.target.value;
    setVendorData({ ...vendorData, cakesnSweets: updatedCakesnSweets });
  };

  const handleCakesnSweetsPriceChange = (e, index) => {
    const updatedCakesnSweets = [...vendorData.cakesnSweets];
    updatedCakesnSweets[index].price = e.target.value;
    setVendorData({ ...vendorData, cakesnSweets: updatedCakesnSweets });
  };

  const handleAddCakesnSweets = () => {
    const updatedCakesnSweets = [...vendorData.cakesnSweets];
    updatedCakesnSweets.push({ name: "", price: "" });
    setVendorData({ ...vendorData, cakesnSweets: updatedCakesnSweets });
    setCakesnSweetsImages([...cakesnSweetsImages, null]);
  };

  const handleRemoveCakesnSweets = (index) => {
    const updatedCakesnSweets = [...vendorData.cakesnSweets];
    updatedCakesnSweets.splice(index, 1);

    const updatedImages = [...cakesnSweetsImages];
    updatedImages.splice(index, 1);

    setVendorData({ ...vendorData, cakesnSweets: updatedCakesnSweets });
    setCakesnSweetsImages(updatedImages);
  };


  const [weddingCardsImages, setWeddingCardsImages] = useState([]);

  const handleWeddingCardsImageChange = (e, index) => {
    const files = e.target.files;
    const updatedImages = [...vendorData.weddingCardsImages];

    if (files.length > 0) {
      updatedImages[index] = files[0]; // Store the file object
    } else {
      updatedImages[index] = null; // Clear the image if no file is selected
    }

    setVendorData((prevData) => ({
      ...prevData,
      weddingCardsImages: updatedImages,
    }));
  };


  const handleWeddingCardsChange = (e, index) => {
    const updatedWeddingCards = [...vendorData.weddingCards];
    updatedWeddingCards[index].name = e.target.value;
    setVendorData({ ...vendorData, weddingCards: updatedWeddingCards });
  };

  const handleWeddingCardsPriceChange = (e, index) => {
    const updatedWeddingCards = [...vendorData.weddingCards];
    updatedWeddingCards[index].price = e.target.value;
    setVendorData({ ...vendorData, weddingCards: updatedWeddingCards });
  };

  const handleAddWeddingCards = () => {
    const updatedWeddingCards = [...vendorData.weddingCards];
    updatedWeddingCards.push({ name: "", price: "" });
    setVendorData({ ...vendorData, weddingCards: updatedWeddingCards });
    setWeddingCardsImages([...weddingCardsImages, null]);
  };

  const handleRemoveWeddingCards = (index) => {
    const updatedWeddingCards = [...vendorData.weddingCards];
    updatedWeddingCards.splice(index, 1);

    const updatedImages = [...weddingCardsImages];
    updatedImages.splice(index, 1);

    setVendorData({ ...vendorData, weddingCards: updatedWeddingCards });
    setWeddingCardsImages(updatedImages);
  };



  const [houseCleanImages, setHouseCleanImages] = useState([]);

  const handleHouseCleanImageChange = (e, index) => {
    const files = e.target.files;
    const updatedImages = [...vendorData.houseCleanImages];

    if (files.length > 0) {
      updatedImages[index] = files[0]; // Store the file object
    } else {
      updatedImages[index] = null; // Clear the image if no file is selected
    }

    setVendorData((prevData) => ({
      ...prevData,
      houseCleanImages: updatedImages,
    }));
  };



  const handleHouseCleanChange = (e, index) => {
    const updatedHouseClean = [...vendorData.houseClean];
    updatedHouseClean[index].name = e.target.value;
    setVendorData({ ...vendorData, houseClean: updatedHouseClean });
  };

  const handleHouseCleanPriceChange = (e, index) => {
    const updatedHouseClean = [...vendorData.houseClean];
    updatedHouseClean[index].price = e.target.value;
    setVendorData({ ...vendorData, houseClean: updatedHouseClean });
  };

  const handleAddHouseClean = () => {
    const updatedHouseClean = [...vendorData.houseClean];
    updatedHouseClean.push({ name: "", price: "" });
    setVendorData({ ...vendorData, houseClean: updatedHouseClean });
    setHouseCleanImages([...houseCleanImages, null]);
  };

  const handleRemoveHouseClean = (index) => {
    const updatedHouseClean = [...vendorData.houseClean];
    updatedHouseClean.splice(index, 1);

    const updatedImages = [...houseCleanImages];
    updatedImages.splice(index, 1);

    setVendorData({ ...vendorData, houseClean: updatedHouseClean });
    setHouseCleanImages(updatedImages);
  };








  const [floristImages, setFloristImages] = useState([]);

  const handleFloristImageChange = (e, index) => {
    const files = e.target.files;
    const updatedImages = [...vendorData.floristImages];

    if (files.length > 0) {
      updatedImages[index] = files[0]; // Store the file object
    } else {
      updatedImages[index] = null; // Clear the image if no file is selected
    }

    setVendorData((prevData) => ({
      ...prevData,
      floristImages: updatedImages,
    }));
  };



  const handleFloristChange = (e, index) => {
    const updatedFlorist = [...vendorData.florist];
    updatedFlorist[index].name = e.target.value;
    setVendorData({ ...vendorData, florist: updatedFlorist });
  };

  const handleFloristPriceChange = (e, index) => {
    const updatedFlorist = [...vendorData.florist];
    updatedFlorist[index].price = e.target.value;
    setVendorData({ ...vendorData, florist: updatedFlorist });
  };

  const handleAddFlorist = () => {
    const updatedFlorist = [...vendorData.florist];
    updatedFlorist.push({ name: "", price: "" });
    setVendorData({ ...vendorData, florist: updatedFlorist });
    setFloristImages([...floristImages, null]);
  };

  const handleRemoveFlorist = (index) => {
    const updatedFlorist = [...vendorData.florist];
    updatedFlorist.splice(index, 1);

    const updatedImages = [...floristImages];
    updatedImages.splice(index, 1);

    setVendorData({ ...vendorData, florist: updatedFlorist });
    setFloristImages(updatedImages);
  };



  const [carServiceImages, setCarServiceImages] = useState([]);

  const handleCarServiceImageChange = (e, index) => {
    const files = e.target.files;
    const updatedImages = [...vendorData.carServiceImages];

    if (files.length > 0) {
      updatedImages[index] = files[0]; // Store the file object
    } else {
      updatedImages[index] = null; // Clear the image if no file is selected
    }

    setVendorData((prevData) => ({
      ...prevData,
      carServiceImages: updatedImages,
    }));
  };



  const handleCarServiceChange = (e, index) => {
    const updatedCarService = [...vendorData.carService];
    updatedCarService[index].name = e.target.value;
    setVendorData({ ...vendorData, carService: updatedCarService });
  };

  const handleCarServicePriceChange = (e, index) => {
    const updatedCarService = [...vendorData.carService];
    updatedCarService[index].price = e.target.value;
    setVendorData({ ...vendorData, carService: updatedCarService });
  };

  const handleAddCarService = () => {
    const updatedCarService = [...vendorData.carService];
    updatedCarService.push({ name: "", price: "" });
    setVendorData({ ...vendorData, carService: updatedCarService });
    setCarServiceImages([...carServiceImages, null]);
  };

  const handleRemoveCarService = (index) => {
    const updatedCarService = [...vendorData.carService];
    updatedCarService.splice(index, 1);

    const updatedImages = [...carServiceImages];
    updatedImages.splice(index, 1);

    setVendorData({ ...vendorData, carService: updatedCarService });
    setCarServiceImages(updatedImages);
  };

  const [carDecorImages, setCarDecorImages] = useState([]);

  const handleCarDecorImagesChange = (e, index) => {
    const files = e.target.files;
    const updatedImages = [...vendorData.carDecorImages];

    if (files.length > 0) {
      updatedImages[index] = files[0]; // Store the file object
    } else {
      updatedImages[index] = null; // Clear the image if no file is selected
    }

    setVendorData((prevData) => ({
      ...prevData,
      carDecorImages: updatedImages,
    }));
  };


  const handleCarDecorPriceChange = (e, index) => {
    const updatedCarDecor = [...vendorData.carDecor];
    updatedCarDecor[index].price = e.target.value;
    setVendorData({ ...vendorData, carDecor: updatedCarDecor });
  };

  const handleAddCarDecor = () => {
    const updatedCarDecor = [...vendorData.carDecor];
    updatedCarDecor.push({ price: "" });
    setVendorData({ ...vendorData, carDecor: updatedCarDecor });
    setCarDecorImages([...carDecorImages, null]);
  };

  const handleRemoveCarDecor = (index) => {
    const updatedCarDecor = [...vendorData.carDecor];
    updatedCarDecor.splice(index, 1);

    const updatedImages = [...carDecorImages];
    updatedImages.splice(index, 1);

    setVendorData({ ...vendorData, carDecor: updatedCarDecor });
    setCarDecorImages(updatedImages);
  };


  const [hennaArtistImages, setHennaArtistImages] = useState([]);

  const handleHennaArtistImagesChange = (e, index) => {
    const files = e.target.files;
    const updatedImages = [...vendorData.hennaArtistImages];

    if (files.length > 0) {
      updatedImages[index] = files[0]; // Store the file object
    } else {
      updatedImages[index] = null; // Clear the image if no file is selected
    }

    setVendorData((prevData) => ({
      ...prevData,
      hennaArtistImages: updatedImages,
    }));
  };


  const handleHennaArtistPriceChange = (e, index) => {
    const updatedHennaArtist = [...vendorData.hennaArtist];
    updatedHennaArtist[index].price = e.target.value;
    setVendorData({ ...vendorData, hennaArtist: updatedHennaArtist });
  };

  const handleAddHennaArtist = () => {
    const updatedHennaArtist = [...vendorData.hennaArtist];
    updatedHennaArtist.push({ price: "" });
    setVendorData({ ...vendorData, hennaArtist: updatedHennaArtist });
    setHennaArtistImages([...hennaArtistImages, null]);
  };

  const handleRemoveHennaArtist = (index) => {
    const updatedHennaArtist = [...vendorData.hennaArtist];
    updatedHennaArtist.splice(index, 1);

    const updatedImages = [...hennaArtistImages];
    updatedImages.splice(index, 1);

    setVendorData({ ...vendorData, hennaArtist: updatedHennaArtist });
    setHennaArtistImages(updatedImages);
  };



  const handleMarqueeCapacityChange = (e, index) => {
    const updatedMarqueeCapacitys = [...vendorData.marqueeCapacity];
    updatedMarqueeCapacitys[index].name = e.target.value;
    setVendorData({ ...vendorData, marqueeCapacity: updatedMarqueeCapacitys });
  };

  const handleMarqueeCapacityPriceChange = (e, index) => {
    const updatedMarqueeCapacitys = [...vendorData.marqueeCapacity];
    updatedMarqueeCapacitys[index].price = e.target.value;
    setVendorData({ ...vendorData, marqueeCapacity: updatedMarqueeCapacitys });
  };

  const handleAddMarqueeCapacity = () => {
    const updatedMarqueeCapacitys = [...vendorData.marqueeCapacity];
    updatedMarqueeCapacitys.push({ name: "", price: "" });
    setVendorData({ ...vendorData, marqueeCapacity: updatedMarqueeCapacitys });
  };

  const handleRemoveMarqueeCapacity = (index) => {
    const updatedMarqueeCapacitys = [...vendorData.marqueeCapacity];
    updatedMarqueeCapacitys.splice(index, 1);
    setVendorData({ ...vendorData, marqueeCapacity: updatedMarqueeCapacitys });
  };

  //const [selectedImagesCount, setSelectedImagesCount] = useState(0);
  const [marqueeDecorImages, setmarqueeDecorImages] = useState([]);

  const handleMarqueeDecorImageChange = (e) => {
    const files = e.target.files;
    //const selectedImages = e.target.files;
    //setSelectedImagesCount(selectedImages.length);
    const updatedImages = [...vendorData.marqueeDecorImages];

    for (let i = 0; i < files.length; i++) {
      updatedImages.push(files[i]);
    }

    setVendorData((prevData) => ({
      ...prevData,
      marqueeDecorImages: updatedImages,
    }));

    console.log('Great! You have selected some new images:', updatedImages);
  };

  const handleHennaArtistChange = (e) => {
    const files = e.target.files;
    const updatedImages = [...vendorData.hennaArtist];

    for (let i = 0; i < files.length; i++) {
      updatedImages.push(files[i]);
    }

    setVendorData((prevData) => ({
      ...prevData,
      hennaArtist: updatedImages,
    }));

    console.log('Great! You have selected some new images:', updatedImages);
  };

  const handlePhotographyStyleChange = (e, index) => {
    const updatedPhotographyStyles = [...vendorData.photographyStyle];
    updatedPhotographyStyles[index].name = e.target.value;
    setVendorData({ ...vendorData, photographyStyle: updatedPhotographyStyles });
  };

  const handlePhotographyStylePriceChange = (e, index) => {
    const updatedPhotographyStyles = [...vendorData.photographyStyle];
    updatedPhotographyStyles[index].price = e.target.value;
    setVendorData({ ...vendorData, photographyStyle: updatedPhotographyStyles });
  };

  const handleAddPhotographyStyle = () => {
    const updatedPhotographyStyles = [...vendorData.photographyStyle];
    updatedPhotographyStyles.push({ name: "", price: "" });
    setVendorData({ ...vendorData, photographyStyle: updatedPhotographyStyles });
  };

  const handleRemovePhotographyStyle = (index) => {
    const updatedPhotographyStyles = [...vendorData.photographyStyle];
    updatedPhotographyStyles.splice(index, 1);
    setVendorData({ ...vendorData, photographyStyle: updatedPhotographyStyles });
  };

  const handleMusicDjsChange = (e, index) => {
    const updatedMusicDjs = [...vendorData.musicDjs];
    updatedMusicDjs[index].name = e.target.value;
    setVendorData({ ...vendorData, musicDjs: updatedMusicDjs });
  };

  const handleMusicDjsPriceChange = (e, index) => {
    const updatedMusicDjs = [...vendorData.musicDjs];
    updatedMusicDjs[index].price = e.target.value;
    setVendorData({ ...vendorData, musicDjs: updatedMusicDjs });
  };

  const handleAddMusicDjs = () => {
    const updatedMusicDjs = [...vendorData.musicDjs];
    updatedMusicDjs.push({ name: "", price: "" });
    setVendorData({ ...vendorData, musicDjs: updatedMusicDjs });
  };

  const handleRemoveMusicDjs = (index) => {
    const updatedMusicDjs = [...vendorData.musicDjs];
    updatedMusicDjs.splice(index, 1);
    setVendorData({ ...vendorData, musicDjs: updatedMusicDjs });
  };


  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log('Vendor Data before sending:', vendorData);
    if (vendorData.password !== vendorData.confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    const formData = new FormData();
    formData.append("name", vendorData.name);
    formData.append("contactNumber", vendorData.contactNumber);
    formData.append("email", vendorData.email);
    formData.append("address", vendorData.address);
    formData.append("service", vendorData.service);
    formData.append("brand", vendorData.brand);
    formData.append("officeaddress", vendorData.officeaddress);
    formData.append("startingPrice", vendorData.startingPrice);
    formData.append("intro", vendorData.intro);
    formData.append("previousProjects", vendorData.previousProjects);
    formData.append("image", vendorData.image);
    formData.append("password", vendorData.password);

    if (vendorData.service === 'Wedding Cards') {
      vendorData.weddingCards.forEach((weddingCards, index) => {
        formData.append(`weddingCards[${index}][name]`, weddingCards.name);
        formData.append(`weddingCards[${index}][price]`, weddingCards.price);

        vendorData.weddingCardsImages.forEach((imageFile, index) => {
          formData.append('weddingCardsImages', imageFile);
        });
      });
    }


    if (vendorData.service === "Marquees") {
      vendorData.marqueeCapacity.forEach((marqueecapacity, index) => {
        formData.append(`marqueeCapacity[${index}][name]`, marqueecapacity.name);
        formData.append(`marqueeCapacity[${index}][price]`, marqueecapacity.price);
      });

      vendorData.marqueeDecorImages.forEach((imageFile, index) => {
        formData.append('marqueeDecorImages', imageFile);
      });

      formData.append("menu", vendorData.menu);

      vendorData.menuItems.forEach((menuItem, index) => {
        formData.append(`menuItems[${index}][name]`, menuItem.name);
        formData.append(`menuItems[${index}][price]`, menuItem.price);
      });

      vendorData.deals.forEach((deal, index) => {
        if (deal && deal.name) {
          formData.append(`deals[${index}][name]`, deal.name);

          if (Array.isArray(deal.items)) {
            deal.items.forEach((item, itemIndex) => {
              if (item && item.name) {
                formData.append(`deals[${index}][items][${itemIndex}][name]`, item.name);
              }
            });
          }
          formData.append(`deals[${index}][price]`, vendorData.dealPrices[index]);
        }
      });

    }

    if (vendorData.service === "Photographers") {
      vendorData.photographyStyle.forEach((photographystyle, index) => {
        formData.append(`photographyStyle[${index}][name]`, photographystyle.name);
        formData.append(`photographyStyle[${index}][price]`, photographystyle.price);
      });

      vendorData.photographypackage.forEach((photographypackage, index) => {
        if (photographypackage && photographypackage.name) {
          formData.append(`photographypackage[${index}][name]`, photographypackage.name);

          if (Array.isArray(photographypackage.items)) {
            photographypackage.items.forEach((item, itemIndex) => {
              if (item && item.name) {
                formData.append(`photographypackage[${index}][items][${itemIndex}][name]`, item.name);
              }
            });
          }
          formData.append(`photographypackage[${index}][price]`, vendorData.dealPrices[index]);
        }
      });
    }

    if (vendorData.service === "Music") {
      vendorData.musicDjs.forEach((musicDjs, index) => {
        formData.append(`musicDjs[${index}][name]`, musicDjs.name);
        formData.append(`musicDjs[${index}][price]`, musicDjs.price);
      });
    }

    if (vendorData.service === "Car Decor") {
      vendorData.carDecor.forEach((carDecor, index) => {
        formData.append(`carDecor[${index}][price]`, carDecor.price);

        const imageFile = vendorData.carDecorImages[index];
        if (imageFile) {
          formData.append('carDecorImages', imageFile);
        }
      });
    }

    if (vendorData.service === "Henna Artist") {
      vendorData.hennaArtist.forEach((hennaArtist, index) => {
        formData.append(`hennaArtist[${index}][price]`, hennaArtist.price);

        const imageFile = vendorData.hennaArtistImages[index];
        if (imageFile) {
          formData.append('hennaArtistImages', imageFile);
        }
      });
    }


    if (vendorData.service === "Cakes & Sweets") {
      vendorData.cakesnSweets.forEach((cakesnsweets, index) => {
        formData.append(`cakesnSweets[${index}][name]`, cakesnsweets.name);
        formData.append(`cakesnSweets[${index}][price]`, cakesnsweets.price);

        vendorData.cakesnSweetsImages.forEach((imageFile, index) => {
          formData.append('cakesnSweetsImages', imageFile);
        });
      });
    }

    if (vendorData.service === "Car Service") {
      vendorData.carService.forEach((carService, index) => {
        formData.append(`carService[${index}][name]`, carService.name);
        formData.append(`carService[${index}][price]`, carService.price);

        vendorData.carServiceImages.forEach((imageFile, index) => {
          formData.append('carServiceImages', imageFile);
        });
      });
    }

    if (vendorData.service === "Florist") {
      vendorData.florist.forEach((florist, index) => {
        formData.append(`florist[${index}][name]`, florist.name);
        formData.append(`florist[${index}][price]`, florist.price);

        vendorData.floristImages.forEach((imageFile, index) => {
          formData.append('floristImages', imageFile);
        });
      });
    }

    if (vendorData.service === "House Clean") {
      vendorData.houseClean.forEach((houseClean, index) => {
        formData.append(`houseClean[${index}][name]`, houseClean.name);
        formData.append(`houseClean[${index}][price]`, houseClean.price);

        vendorData.houseCleanImages.forEach((imageFile, index) => {
          formData.append('houseCleanImages', imageFile);
        });
      });
    }



    if (vendorData.service === "Catering") {
      formData.append("menu", vendorData.menu);

      vendorData.menuItems.forEach((menuItem, index) => {
        formData.append(`menuItems[${index}][name]`, menuItem.name);
        formData.append(`menuItems[${index}][price]`, menuItem.price);
      });

      vendorData.deals.forEach((deal, index) => {
        if (deal && deal.name) {
          formData.append(`deals[${index}][name]`, deal.name);

          if (Array.isArray(deal.items)) {
            deal.items.forEach((item, itemIndex) => {
              if (item && item.name) {
                formData.append(`deals[${index}][items][${itemIndex}][name]`, item.name);
              }
            });
          }
          formData.append(`deals[${index}][price]`, vendorData.dealPrices[index]);
        }
      });
    }


    if (vendorData.service === "Salons") {
      vendorData.salonsmenuItems.forEach((menuItem, index) => {
        formData.append(`salonsmenuItems[${index}][name]`, menuItem.name);
        formData.append(`salonsmenuItems[${index}][price]`, menuItem.price);
      });

      vendorData.salonsdeals.forEach((salonsdeal, index) => {
        if (salonsdeal && salonsdeal.name) {
          formData.append(`salonsdeals[${index}][name]`, salonsdeal.name);

          if (Array.isArray(salonsdeal.items)) {
            salonsdeal.items.forEach((item, itemIndex) => {
              if (item && item.name) {
                formData.append(`salonsdeals[${index}][items][${itemIndex}][name]`, item.name);
              }
            });
          }
          // Append total deal price here
          formData.append(`salonsdeals[${index}][price]`, vendorData.dealPrices[index]);
        }
      });
    }


    try {
      const response = await Axios.post(
        "http://localhost:9002/vendors",
        formData,
        {
          headers: { "Content-Type": "multipart/form-data" },
        }
      );

      console.log("Response from server:", response.data);
      alert("Successfully registered !!!");

      setVendorData({
        name: "",
        contactNumber: "",
        email: "",
        address: "",
        service: "",
        brand: "",
        officeaddress: "",
        startingPrice: "",
        intro: "",
        previousProjects: "",
        image: null,
        password: "",
        confirmPassword: "",
        capacity: "",
        servicesOffered: "",
        photographyStyle: [{ name: "", price: "" }],
        menuItems: [{ name: "", price: "" }],
        cakesnSweets: [{ name: "", price: "" }],
        marqueeCapacity: [{ name: "", price: "" }],
        dealItems: [{ name: "", price: "" }],
        cards: [
          {
            type: '',
            images: [],
            price: '',
          },
          {
            type: 'Premium',
            images: [],
            price: '',
          },
        ],
      });
      console.log('Vendor Data after sending:', vendorData);
      navigate(`/${vendorData.service}`);
    } catch (error) {
      console.error("Error:", error);
      alert("Registration failed. Please check your input.");
    }

  }


  return (
    <div className="registration-form">
      <nav className="navbar navbar-expand-md navbar-dark bg-dark al justify-content-center">
        <div>
          <Link to="/" style={{ padding: '7px', fontSize: '14px', textDecoration: 'none', color: 'white' }}>Back</Link>
        </div>
        <div className="d-flex justify-content-center align-items-center flex-grow-1">
          <h1 className="navbar-brand display-h1 text-uppercase fw-bold mb-2" style={{ padding: '15px', fontSize: '34px' }}>Vendor Registration</h1>
        </div>
      </nav>
      <div className="container-fluid1">
        <div className="row">
          <div className="col-md-4 registration-image"></div>
          <div className="col-md-6">
            <form onSubmit={handleSubmit} encType="multipart/form-data">
              <div className="form-group2 text-uppercase fw-bold mx-auto my-1">
                <label htmlFor="name">Name:</label>
              </div>
              <input
                type="text"
                id="name"
                name="name"
                className="form-control"
                autoComplete="off"
                value={vendorData.name}
                onChange={handleInputChange}
              />
              <div className="form-group2 text-uppercase fw-bold mx-auto my-1">
                <label htmlFor="contactNumber">Contact Number:</label>
              </div>
              <input
                type="text"
                id="contactNumber"
                name="contactNumber"
                autoComplete="off"
                className="form-control"
                value={vendorData.contactNumber}
                onChange={handleInputChange}
              />
              <div className="form-group2 text-uppercase fw-bold mx-auto my-1">
                <label htmlFor="email">Email:</label>
              </div>
              <input
                type="email"
                id="email"
                name="email"
                autoComplete="off"
                className="form-control"
                value={vendorData.email}
                onChange={handleInputChange}
              />
              <div className="form-group2 text-uppercase fw-bold mx-auto my-1">
                <label htmlFor="address">Address:</label>
              </div>
              <input
                type="text"
                id="address"
                name="address"
                className="form-control"
                value={vendorData.address}
                onChange={handleInputChange}
              />
              <div className="form-group2 text-uppercase fw-bold mx-auto my-1">
                <label htmlFor="service">Service:</label>
              </div>
              <select
                type="text"
                id="service"
                name="service"
                className="form-control"
                value={vendorData.service}
                onChange={handleServiceChange}
              >
                <option value="Marquees">Marquees</option>
                <option value="Catering">Catering</option>
                <option value="Photographers">Photographers</option>
                <option value="Salons">Salons</option>
                <option value="Music">Music</option>
                <option value="Henna Artist">Henna Artist</option>
                <option value="Car Decor">Car Decor</option>
                <option value="Car Service">Car Service</option>
                <option value="Transport">Transport</option>
                <option value="Wedding Cards">Wedding Cards</option>
                <option value="Shopping Suggest">Shopping Suggest</option>
                <option value="Cakes & Sweets">Cakes & Sweets</option>
                <option value="Florist">Florist</option>
                <option value="House Clean">House Clean</option>
              </select>

              {vendorData.service === "House Clean" && (
                <div>
                  <div className="form-group2 text-uppercase fw-bold mx-auto my-1">
                    <label htmlFor="houseClean">House Clean:</label>
                  </div>
                  {vendorData.houseClean.map((houseClean, index) => (
                    <div key={index} className="houseClean">
                      <input
                        type="text"
                        placeholder="House Clean"
                        value={houseClean.name}
                        onChange={(e) => handleHouseCleanChange(e, index)}
                      />
                      <input
                        type="text"
                        placeholder="Price"
                        value={houseClean.price}
                        onChange={(e) => handleHouseCleanPriceChange(e, index)}
                      />
                      <div className="form-group2 text-uppercase fw-bold mx-auto my-1">
                        <label htmlFor="image">Upload Image:</label>
                      </div>
                      <input
                        type="file"
                        name="houseCleanImages"
                        accept="image/*"
                        className="form-control"
                        multiple
                        onChange={(e) => handleHouseCleanImageChange(e, index)}
                      />

                      <button
                        type="button"
                        onClick={() => handleRemoveHouseClean(index)}
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                  <button
                    type="button"
                    onClick={handleAddHouseClean}
                  >
                    Add More
                  </button>
                </div>
              )}

              {vendorData.service === "Florist" && (
                <div>
                  <div className="form-group2 text-uppercase fw-bold mx-auto my-1">
                    <label htmlFor="florist">Florist:</label>
                  </div>
                  {vendorData.florist.map((florist, index) => (
                    <div key={index} className="florist">
                      <input
                        type="text"
                        placeholder="Florist"
                        value={florist.name}
                        onChange={(e) => handleFloristChange(e, index)}
                      />
                      <input
                        type="text"
                        placeholder="Price"
                        value={florist.price}
                        onChange={(e) => handleFloristPriceChange(e, index)}
                      />
                      <div className="form-group2 text-uppercase fw-bold mx-auto my-1">
                        <label htmlFor="image">Upload Image:</label>
                      </div>
                      <input
                        type="file"
                        name="floristImages"
                        accept="image/*"
                        className="form-control"
                        multiple
                        onChange={(e) => handleFloristImageChange(e, index)}
                      />

                      <button
                        type="button"
                        onClick={() => handleRemoveFlorist(index)}
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                  <button
                    type="button"
                    onClick={handleAddFlorist}
                  >
                    Add More
                  </button>
                </div>
              )}

              {vendorData.service === "Car Service" && (
                <div>
                  <div className="form-group2 text-uppercase fw-bold mx-auto my-1">
                    <label htmlFor="carService">Car Service:</label>
                  </div>
                  {vendorData.carService.map((carService, index) => (
                    <div key={index} className="car-Service">
                      <input
                        type="text"
                        placeholder="Car Service"
                        value={carService.name}
                        onChange={(e) => handleCarServiceChange(e, index)}
                      />
                      <input
                        type="text"
                        placeholder="Price"
                        value={carService.price}
                        onChange={(e) => handleCarServicePriceChange(e, index)}
                      />
                      <div className="form-group2 text-uppercase fw-bold mx-auto my-1">
                        <label htmlFor="image">Upload Image:</label>
                      </div>
                      <input
                        type="file"
                        name="carServiceImages"
                        accept="image/*"
                        className="form-control"
                        multiple
                        onChange={(e) => handleCarServiceImageChange(e, index)}
                      />

                      <button
                        type="button"
                        onClick={() => handleRemoveCarService(index)}
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                  <button
                    type="button"
                    onClick={handleAddCarService}
                  >
                    Add More
                  </button>
                </div>
              )}

              {vendorData.service === "Car Decor" && (
                <div>
                  <div className="form-group2 text-uppercase fw-bold mx-auto my-1">
                    <label htmlFor="carDecor">Car Decoration:</label>
                  </div>
                  {vendorData.carDecor.map((carDecor, index) => (
                    <div key={index} className="car-Decor">
                      <input
                        type="text"
                        placeholder="Price"
                        value={carDecor.price}
                        onChange={(e) => handleCarDecorPriceChange(e, index)}
                      />
                      <div className="form-group2 text-uppercase fw-bold mx-auto my-1">
                        <label htmlFor="image">Upload Image:</label>
                      </div>
                      <input
                        type="file"
                        name="carDecorImages"
                        accept="image/*"
                        className="form-control"
                        multiple
                        onChange={(e) => handleCarDecorImagesChange(e, index)}
                      />

                      <button
                        type="button"
                        onClick={() => handleRemoveCarDecor(index)}
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                  <button
                    type="button"
                    onClick={handleAddCarDecor}
                  >
                    Add More
                  </button>
                </div>
              )}

              {vendorData.service === "Henna Artist" && (
                <div>
                  <div className="form-group2 text-uppercase fw-bold mx-auto my-1">
                    <label htmlFor="hennaArtist">Designs :</label>
                  </div>
                  {vendorData.hennaArtist.map((hennaArtist, index) => (
                    <div key={index} className="hennaArtist">
                      <input
                        type="text"
                        placeholder="Price"
                        value={hennaArtist.price}
                        onChange={(e) => handleHennaArtistPriceChange(e, index)}
                      />
                      <div className="form-group2 text-uppercase fw-bold mx-auto my-1">
                        <label htmlFor="image">Upload Image:</label>
                      </div>
                      <input
                        type="file"
                        name="hennaArtistImages"
                        accept="image/*"
                        className="form-control"
                        multiple
                        onChange={(e) => handleHennaArtistImagesChange(e, index)}
                      />

                      <button
                        type="button"
                        onClick={() => handleRemoveHennaArtist(index)}
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                  <button
                    type="button"
                    onClick={handleAddHennaArtist}
                  >
                    Add More
                  </button>
                </div>
              )}

              {vendorData.service === "Cakes & Sweets" && (
                <div>
                  <div className="form-group2 text-uppercase fw-bold mx-auto my-1">
                    <label htmlFor="cakesnSweets">Cakes & Sweets:</label>
                  </div>
                  {vendorData.cakesnSweets.map((cakesnsweets, index) => (
                    <div key={index} className="marquee-Capacity">
                      <input
                        type="text"
                        placeholder="Cakes & Sweets"
                        value={cakesnsweets.name}
                        onChange={(e) => handleCakesnSweetsChange(e, index)}
                      />
                      <input
                        type="text"
                        placeholder="Price"
                        value={cakesnsweets.price}
                        onChange={(e) => handleCakesnSweetsPriceChange(e, index)}
                      />
                      <div className="form-group2 text-uppercase fw-bold mx-auto my-1">
                        <label htmlFor="image">Upload Image:</label>
                      </div>
                      <input
                        type="file"
                        name="cakesnSweetsImages"
                        accept="image/*"
                        className="form-control"
                        multiple
                        onChange={(e) => handleCakesnSweetsImageChange(e, index)}
                      />

                      <button
                        type="button"
                        onClick={() => handleRemoveCakesnSweets(index)}
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                  <button
                    type="button"
                    onClick={handleAddCakesnSweets}
                  >
                    Add More
                  </button>
                </div>
              )}




              {vendorData.service === "Marquees" && (
                <><div>
                  <div className="form-group2 text-uppercase fw-bold mx-auto my-1">
                    <label htmlFor="marqueeCapacity">Marquee Capacity:</label>
                  </div>
                  {vendorData.marqueeCapacity.map((marqueecapacity, index) => (
                    <div key={index} className="marquee-Capacity">
                      <input
                        type="text"
                        placeholder="Marquee Capacity"
                        value={marqueecapacity.name}
                        onChange={(e) => handleMarqueeCapacityChange(e, index)} />
                      <input
                        type="text"
                        placeholder="Price"
                        value={marqueecapacity.price}
                        onChange={(e) => handleMarqueeCapacityPriceChange(e, index)} />
                      <button
                        type="button"
                        onClick={() => handleRemoveMarqueeCapacity(index)}
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                  <button
                    type="button"
                    onClick={handleAddMarqueeCapacity}
                  >
                    Add More
                  </button>

                  <div className="form-group2 text-uppercase fw-bold mx-auto my-1">
                    <label htmlFor="marqueeDecorImages">Decorations :</label>
                  </div>
                  <input
                    type="file"
                    name="marqueeDecorImages"
                    accept="image/*"
                    className="form-control"
                    multiple
                    onChange={(e) => handleMarqueeDecorImageChange(e)} />
                </div><div>
                    <div className="form-group2 text-uppercase fw-bold mx-auto my-1">
                      <label htmlFor="menu">Menu:</label>
                    </div>
                    <input
                      type="text"
                      id="menu"
                      name="menu"
                      className="form-control"
                      value={vendorData.menu}
                      onChange={handleInputChange} />
                    <div className="form-group2 text-uppercase fw-bold mx-auto my-1">
                      <label>Menu Items:</label>
                    </div>
                    {vendorData.menuItems.map((menuItem, index) => (
                      <div key={index} className="menu-ite">
                        <input
                          type="text"
                          placeholder="Item name"
                          value={menuItem.name}
                          onChange={(e) => handleMenuItemChange(e, index)} />
                        <input
                          type="text"
                          placeholder="Price"
                          value={menuItem.price}
                          onChange={(e) => handleMenuItemPriceChange(e, index)} />
                        <button
                          type="button"
                          onClick={() => handleRemoveMenuItem(index)}
                        >
                          Remove
                        </button>
                      </div>
                    ))}
                    <button
                      type="button"
                      onClick={handleAddMenuItem}
                    >
                      Add Menu Item
                    </button>

                    <div className="form-group2 text-uppercase fw-bold mx-auto my-1">
                      <label>DEALS:</label>
                    </div>


                    {Array.isArray(vendorData.deals) && vendorData.deals.length > 0 && (
                      <div>
                        {vendorData.deals.map((deal, dealIndex) => (
                          <div key={dealIndex}>
                            <div className="form-group2 text-uppercase fw-bold mx-auto my-1">
                              <label>Deal {dealIndex + 1}:</label>
                            </div>
                            <input
                              type="text"
                              id={`deals[${dealIndex}]`}
                              name={`deals[${dealIndex}]`}
                              className="form-control"
                              value={deal.name}
                              onChange={(e) => handleDealChange(e, dealIndex)} />

                            <div className="form-group2 text-uppercase fw-bold mx-auto my-1">
                              <label>Deal {dealIndex + 1} Items:</label>
                            </div>
                            {Array.isArray(deal.items) && deal.items.map((dealItem, itemIndex) => (
                              <div key={itemIndex} className="deal-item">
                                <input
                                  type="text"
                                  placeholder="Item name"
                                  value={dealItem.name}
                                  onChange={(e) => handleDealItemChange(e, dealIndex, itemIndex)} />
                              </div>
                            ))}

                            <button
                              type="button"
                              onClick={() => handleAddDealItem(dealIndex)}
                            >
                              Add Deal Item
                            </button>

                            <button
                              type="button"
                              onClick={() => handleRemoveDeal(dealIndex)}
                            >
                              Remove Deal
                            </button>

                            <div className="form-group2 text-uppercase fw-bold mx-auto my-1">
                              <label>Total Deal {dealIndex + 1} Price:</label>
                            </div>
                            <input
                              type="text"
                              placeholder={`Total Price for Deal ${dealIndex + 1}`}
                              value={vendorData.dealPrices[dealIndex]}
                              onChange={(e) => handleDealPriceChange(e, dealIndex)} />
                          </div>
                        ))}
                      </div>

                    )}

                    <button type="button" onClick={handleAddDeal}>
                      Add Deal
                    </button>
                  </div></>
              )}

              {vendorData.service === "Catering" && (
                <div>
                  <div className="form-group2 text-uppercase fw-bold mx-auto my-1">
                    <label htmlFor="menu">Menu:</label>
                  </div>
                  <input
                    type="text"
                    id="menu"
                    name="menu"
                    className="form-control"
                    value={vendorData.menu}
                    onChange={handleInputChange}
                  />
                  <div className="form-group2 text-uppercase fw-bold mx-auto my-1">
                    <label>Menu Items:</label>
                  </div>
                  {vendorData.menuItems.map((menuItem, index) => (
                    <div key={index} className="menu-ite">
                      <input
                        type="text"
                        placeholder="Item name"
                        value={menuItem.name}
                        onChange={(e) => handleMenuItemChange(e, index)}
                      />
                      <input
                        type="text"
                        placeholder="Price"
                        value={menuItem.price}
                        onChange={(e) => handleMenuItemPriceChange(e, index)}
                      />
                      <button
                        type="button"
                        onClick={() => handleRemoveMenuItem(index)}
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                  <button
                    type="button"
                    onClick={handleAddMenuItem}
                  >
                    Add Menu Item
                  </button>

                  <div className="form-group2 text-uppercase fw-bold mx-auto my-1">
                    <label>DEALS:</label>
                  </div>


                  {Array.isArray(vendorData.deals) && vendorData.deals.length > 0 && (
                    <div>
                      {vendorData.deals.map((deal, dealIndex) => (
                        <div key={dealIndex}>
                          <div className="form-group2 text-uppercase fw-bold mx-auto my-1">
                            <label>Deal {dealIndex + 1}:</label>
                          </div>
                          <input
                            type="text"
                            id={`deals[${dealIndex}]`}
                            name={`deals[${dealIndex}]`}
                            className="form-control"
                            value={deal.name}
                            onChange={(e) => handleDealChange(e, dealIndex)}
                          />

                          <div className="form-group2 text-uppercase fw-bold mx-auto my-1">
                            <label>Deal {dealIndex + 1} Items:</label>
                          </div>
                          {Array.isArray(deal.items) && deal.items.map((dealItem, itemIndex) => (
                            <div key={itemIndex} className="deal-item">
                              <input
                                type="text"
                                placeholder="Item name"
                                value={dealItem.name}
                                onChange={(e) => handleDealItemChange(e, dealIndex, itemIndex)}
                              />
                            </div>
                          ))}

                          <button
                            type="button"
                            onClick={() => handleAddDealItem(dealIndex)}
                          >
                            Add Deal Item
                          </button>

                          <button
                            type="button"
                            onClick={() => handleRemoveDeal(dealIndex)}
                          >
                            Remove Deal
                          </button>

                          <div className="form-group2 text-uppercase fw-bold mx-auto my-1">
                            <label>Total Deal {dealIndex + 1} Price:</label>
                          </div>
                          <input
                            type="text"
                            placeholder={`Total Price for Deal ${dealIndex + 1}`}
                            value={vendorData.dealPrices[dealIndex]}
                            onChange={(e) => handleDealPriceChange(e, dealIndex)}
                          />
                        </div>
                      ))}
                    </div>

                  )}

                  <button type="button" onClick={handleAddDeal}>
                    Add Deal
                  </button>

                </div>
              )}

              {vendorData.service === "Salons" && (
                <div>
                  <div className="form-group2 text-uppercase fw-bold mx-auto my-1">
                    <label htmlFor="menu">Menu:</label>
                  </div>
                  <input
                    type="text"
                    id="menu"
                    name="menu"
                    className="form-control"
                    value={vendorData.menu}
                    onChange={handleInputChange}
                  />
                  <div className="form-group2 text-uppercase fw-bold mx-auto my-1">
                    <label>Menu Items:</label>
                  </div>
                  {vendorData.salonsmenuItems.map((salonsmenuItem, index) => (
                    <div key={index} className="salons-menu-item">
                      <input
                        type="text"
                        placeholder="Item name"
                        value={salonsmenuItem.name}
                        onChange={(e) => handleSalonsMenuItemChange(e, index)}
                      />
                      <input
                        type="text"
                        placeholder="Price"
                        value={salonsmenuItem.price}
                        onChange={(e) => handleSalonsMenuItemPriceChange(e, index)}
                      />
                      <button
                        type="button"
                        onClick={() => handleRemoveSalonsMenuItem(index)}
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                  <button
                    type="button"
                    onClick={handleAddSalonsMenuItem}
                  >
                    Add Menu Item
                  </button>

                  <div className="form-group2 text-uppercase fw-bold mx-auto my-1">
                    <label>DEALS:</label>
                  </div>


                  {Array.isArray(vendorData.salonsdeals) && vendorData.salonsdeals.length > 0 && (
                    <div>
                      {vendorData.salonsdeals.map((salondeal, dealIndex) => (
                        <div key={dealIndex}>
                          <div className="form-group2 text-uppercase fw-bold mx-auto my-1">
                            <label>Deal {dealIndex + 1}:</label>
                          </div>
                          <input
                            type="text"
                            id={`salonsdeals[${dealIndex}]`}
                            name={`salonsdeals[${dealIndex}]`}
                            className="form-control"
                            value={salondeal.name}
                            onChange={(e) => handleSalonsDealChange(e, dealIndex)}
                          />

                          <div className="form-group2 text-uppercase fw-bold mx-auto my-1">
                            <label>Deal {dealIndex + 1} Items:</label>
                          </div>
                          {Array.isArray(salondeal.items) && salondeal.items.map((dealItem, itemIndex) => (
                            <div key={itemIndex} className="deal-item">
                              <input
                                type="text"
                                placeholder="Item name"
                                value={dealItem.name}
                                onChange={(e) => handleSalonsDealItemChange(e, dealIndex, itemIndex)}
                              />
                            </div>
                          ))}

                          <button
                            type="button"
                            onClick={() => handleAddSalonsDealItem(dealIndex)}
                          >
                            Add Deal Item
                          </button>

                          <button
                            type="button"
                            onClick={() => handleRemoveSalonsDeal(dealIndex)}
                          >
                            Remove Deal
                          </button>

                          <div className="form-group2 text-uppercase fw-bold mx-auto my-1">
                            <label>Total Deal {dealIndex + 1} Price:</label>
                          </div>
                          <input
                            type="text"
                            placeholder={`Total Price for Deal ${dealIndex + 1}`}
                            value={vendorData.dealPrices[dealIndex]}
                            onChange={(e) => handleSalonsDealPriceChange(e, dealIndex)}
                          />
                        </div>
                      ))}
                    </div>

                  )}

                  <button type="button" onClick={handleAddSalonsDeal}>
                    Add Deal
                  </button>

                </div>
              )}


              {vendorData.service === "Photographers" && (
                <div>
                  <div className="form-group2 text-uppercase fw-bold mx-auto my-1">
                    <label htmlFor="photographyStyle">Photography Style:</label>
                  </div>

                  {vendorData.photographyStyle.map((photographystyle, index) => (
                    <div key={index} className="marquee-Capacity">
                      <input
                        type="text"
                        placeholder="Occasion"
                        value={photographystyle.name}
                        onChange={(e) => handlePhotographyStyleChange(e, index)}
                      />
                      <input
                        type="text"
                        placeholder="Price"
                        value={photographystyle.price}
                        onChange={(e) => handlePhotographyStylePriceChange(e, index)}
                      />
                      <button
                        type="button"
                        onClick={() => handleRemovePhotographyStyle(index)}
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                  <button
                    type="button"
                    onClick={handleAddPhotographyStyle}
                  >
                    Add More
                  </button>

                  {vendorData.photographypackage.map((photographypackage, dealIndex) => (
                    <div key={dealIndex}>
                      <div className="form-group2 text-uppercase fw-bold mx-auto my-1">
                        <label>Package {dealIndex + 1}:</label>
                      </div>
                      <input
                        type="text"
                        id={`photographypackage[${dealIndex}]`}
                        name={`photographypackage[${dealIndex}]`}
                        className="form-control"
                        value={photographypackage.name}
                        onChange={(e) => handlePhotographyPackageChange(e, dealIndex)} />

                      <div className="form-group2 text-uppercase fw-bold mx-auto my-1">
                        <label>Package {dealIndex + 1} Includes:</label>
                      </div>
                      {Array.isArray(photographypackage.items) && photographypackage.items.map((photographypackageItem, itemIndex) => (
                        <div key={itemIndex} className="deal-item">
                          <input
                            type="text"
                            placeholder="Item name"
                            value={photographypackageItem.name}
                            onChange={(e) => handlePhotographyPackageItemChange(e, dealIndex, itemIndex)} />
                        </div>
                      ))}

                      <button
                        type="button"
                        onClick={() => handleAddPhotographyPackageItem(dealIndex)}
                      >
                        Add Package Item
                      </button>

                      <button
                        type="button"
                        onClick={() => handleRemovePhotographyPackage(dealIndex)}
                      >
                        Remove
                      </button>

                      <div className="form-group2 text-uppercase fw-bold mx-auto my-1">
                        <label>Total Package {dealIndex + 1} Price:</label>
                      </div>
                      <input
                        type="text"
                        placeholder={`Total Price for Deal ${dealIndex + 1}`}
                        value={vendorData.dealPrices[dealIndex]}
                        onChange={(e) => handlePhotographyPackagePriceChange(e, dealIndex)} />
                    </div>
                  ))}
                  <button type="button" onClick={handleAddPhotographyPackage}>
                    Add New Package
                  </button>
                </div>
              )}

              {vendorData.service === "Music" && (
                <div>
                  <div className="form-group2 text-uppercase fw-bold mx-auto my-1">
                    <label htmlFor="photographyStyle">Music Events:</label>
                  </div>

                  {vendorData.musicDjs.map((musicDjs, index) => (
                    <div key={index} className="music-Djs">
                      <input
                        type="text"
                        placeholder="Occasion"
                        value={musicDjs.name}
                        onChange={(e) => handleMusicDjsChange(e, index)}
                      />
                      <input
                        type="text"
                        placeholder="Price"
                        value={musicDjs.price}
                        onChange={(e) => handleMusicDjsPriceChange(e, index)}
                      />
                      <button
                        type="button"
                        onClick={() => handleRemoveMusicDjs(index)}
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                  <button
                    type="button"
                    onClick={handleAddMusicDjs}
                  >
                    Add More
                  </button>
                </div>
              )}



              {vendorData.service === "Wedding Cards" && (
                <div>
                  <div className="form-group2 text-uppercase fw-bold mx-auto my-1">
                    <label htmlFor="weddingCards">Wedding Cards:</label>
                  </div>
                  {vendorData.weddingCards.map((weddingCards, index) => (
                    <div key={index} className="wedding-Cards">
                      <input
                        type="text"
                        placeholder="Wedding Cards"
                        value={weddingCards.name}
                        onChange={(e) => handleWeddingCardsChange(e, index)}
                      />
                      <input
                        type="text"
                        placeholder="Price"
                        value={weddingCards.price}
                        onChange={(e) => handleWeddingCardsPriceChange(e, index)}
                      />
                      <div className="form-group2 text-uppercase fw-bold mx-auto my-1">
                        <label htmlFor="image">Upload Image:</label>
                      </div>
                      <input
                        type="file"
                        name="weddingCardsImages"
                        accept="image/*"
                        className="form-control"
                        multiple
                        onChange={(e) => handleWeddingCardsImageChange(e, index)}
                      />

                      <button
                        type="button"
                        onClick={() => handleRemoveWeddingCards(index)}
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                  <button
                    type="button"
                    onClick={handleAddWeddingCards}
                  >
                    Add More
                  </button>
                </div>
              )}




              <div className="form-group2 text-uppercase fw-bold mx-auto my-1">
                <label htmlFor="brand">Brand:</label>
              </div>
              <input
                type="text"
                id="brand"
                name="brand"
                autoComplete="off"
                className="form-control"
                value={vendorData.brand}
                onChange={handleInputChange}
              />
              <div className="form-group2 text-uppercase fw-bold mx-auto my-1">
                <label htmlFor="officeaddress">Office Address:</label>
              </div>
              <input
                type="text"
                id="officeaddress"
                name="officeaddress"
                autoComplete="off"
                className="form-control"
                value={vendorData.officeaddress}
                onChange={handleInputChange}
              />
              <div className="form-group2 text-uppercase fw-bold mx-auto my-1">
                <label htmlFor="startingPrice">Starting Price:</label>
              </div>
              <input
                type="number"
                id="startingPrice"
                name="startingPrice"
                className="form-control"
                value={vendorData.startingPrice}
                onChange={handleInputChange}
              />

              <div className="form-group2 text-uppercase fw-bold mx-auto my-1">
                <label htmlFor="intro">Introduction:</label>
              </div>
              <textarea
                type="text"
                id="intro"
                name="intro"
                className="form-control"
                value={vendorData.intro}
                onChange={handleInputChange}
              />
              <div className="form-group2 text-uppercase fw-bold mx-auto my-1">
                <label htmlFor="previousProjects">Previous Projects:</label>
              </div>
              <textarea
                type="text"
                id="previousProjects"
                name="previousProjects"
                className="form-control"
                value={vendorData.previousProjects}
                onChange={handleInputChange}
              />
              <div className="form-group2 text-uppercase fw-bold mx-auto my-1">
                <label htmlFor="image">Upload Image:</label>
              </div>
              <input
                type="file"
                id="image"
                name="images"
                accept="image/*"
                className="form-control"
                onChange={handleImageUpload}
              />
              <div className="form-group2 text-uppercase fw-bold mx-auto my-1">
                <label htmlFor="password">Password:</label>
              </div>
              <input
                type="password"
                id="password"
                name="password"
                className="form-control"
                value={vendorData.password}
                onChange={handleInputChange}
              />
              <div className="form-group2 text-uppercase fw-bold mx-auto my-1">
                <label htmlFor="confirmPassword">Confirm Password:</label>
              </div>
              <input
                type="password"
                id="confirmPassword"
                name="confirmPassword"
                className="form-control"
                value={vendorData.confirmPassword}
                onChange={handleInputChange}
              />
              <button type="submit" className="btn btn-primary navbar-dark bg-dark al mx-auto my-1">
                Register
              </button>
            </form>
          </div>
          <div className="col-md-2 registration-form"></div>
        </div>
      </div >
    </div >
  );
}

export default RegistrationVendor;
import React, { useState, useEffect, useCallback } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import StarRating from './starrating';
import axios from 'axios';
import './VendorDetails.css';
import marquee from 'D:/fyp/src/images/hall.jpg';
import cat from 'D:/fyp/src/images/cat1.jpg';
import photo from 'D:/fyp/src/images/photo1.jpg';
import salons from 'D:/fyp/src/images/bridal.jpg';
import henna from 'D:/fyp/src/images/henna3.jpg';
import cake from 'D:/fyp/src/images/pexels-brent-keane-1702373.jpg';
import cars from 'D:/fyp/src/images/car1.jpg';
import cardecor from 'D:/fyp/src/images/carde.jpeg';
import wedding from 'D:/fyp/src/images/wed1.jpg';
import florist from 'D:/fyp/src/images/flower4.jpeg';
import music from 'D:/fyp/src/images/music2.jpg';
import house from 'D:/fyp/src/images/clean.jpg';


const VendorDetail = ({ order }) => {
  const { id } = useParams();
  const [orders, setOrders] = useState([]);
  const { vendorId } = useParams();
  const [userRating, setUserRating] = useState(0);
  const [vendor, setVendor] = useState(null);
  const [user, setUser] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [reviewText, setReviewText] = useState('');
  const [orderData, setOrderData] = useState({
    name: "",
    contactNumber: "",
    email: '',
    selectedMenuOrDeal: "", // New field to store the selected menu or deal
    selectedMarquee: "",
    selectedImage: "",
    selectedCake: "",
    selectedCar: "",
    selectedFlorist: "",
    selectedCard: "",
    selectedHouseClean: "",
    selectedDecoration: "",
    selectedHenna: "",
    selectedSalonsDeal: "",
    selectedPhotography: "",
    selectedPhotographyPackage: "",
    selectedMusic: "",
    selectedMenuItems: "",
  });

  const serviceImages = {
    "Marquees": marquee,
    "Catering": cat,
    "Photographers": photo,
    "Salons": salons,
    "Henna Artist": henna,
    "Music": music,
    "Cakes & Sweets": cake,
    "Car Service": cars,
    "Wedding Cards": wedding,
    "Car Decor": cardecor,
    "House Clean": house,
    "Florist": florist,
  };
  const [selectedHenna, setSelectedHenna] = useState(null);

  const handleHennaSelection = (index) => {
    const selectedHenna = vendor.hennaArtist[index];
    setSelectedHenna(selectedHenna);
  };

  const [selectedDecoration, setSelectedDecoration] = useState(null);

  const handleDecorationSelection = (index) => {
    const selectedDecoration = vendor.carDecor[index];
    setSelectedDecoration(selectedDecoration);
  };

  const [selectedCake, setSelectedCake] = useState(null);

  const handleCakeSelection = (index) => {
    const selectedCake = vendor.cakesnSweets[index];
    setSelectedCake(selectedCake);
  };

  const [selectedCard, setSelectedCard] = useState(null);

  const handleCardSelection = (index) => {
    const selectedCard = vendor.weddingCards[index];
    setSelectedCard(selectedCard);
  };

  const [selectedCar, setSelectedCar] = useState(null);

  const handleCarSelection = (index) => {
    const selectedCar = vendor.carService[index];
    setSelectedCar(selectedCar);
  };

  const [selectedFlorist, setSelectedFlorist] = useState(null);

  const handleFloristSelection = (index) => {
    const selectedFlorist = vendor.florist[index];
    setSelectedFlorist(selectedFlorist);
  };

  const [selectedHouseClean, setSelectedHouseClean] = useState(null);

  const handleHouseCleanSelection = (index) => {
    const selectedHouseClean = vendor.houseClean[index];
    setSelectedHouseClean(selectedHouseClean);
  };


  const [selectedImage, setSelectedImage] = useState(null);

  const handleMarqueeDecorSelection = (index) => {
    const selectedImage = vendor.marqueeDecorImages[index];
    setSelectedImage(selectedImage);
  };

  const [selectedMarquee, setSelectedMarquee] = useState(null);

  const handleMarqueeSelection = (index) => {
    const selectedMarquee = vendor.marqueeCapacity[index];
    setSelectedMarquee(selectedMarquee);
  };

  const [selectedPhotography, setSelectedPhotography] = useState(null);

  const handlePhotographySelection = (index) => {
    const selectedPhotography = vendor.photographyStyle[index];
    setSelectedPhotography(selectedPhotography);
  };

  const [selectedPhotographyPackage, setSelectedPhotographyPackage] = useState(null);
  const [selectedPhotographyPackageItems, setSelectedPhotographyPackageItems] = useState([]);

  const handlePhotographyPackageSelection = (index) => {
    const selectedPhotographyPackage = vendor.photographypackage[index];
    setSelectedPhotographyPackage(selectedPhotographyPackage);

    setSelectedPhotographyPackageItems(selectedPhotographyPackage.items || []);
  };

  const [selectedMusic, setSelectedMusic] = useState(null);

  const handleMusicSelection = (index) => {
    const selectedMusic = vendor.musicDjs[index];
    setSelectedMusic(selectedMusic);
  };


  const [selectedDeal, setSelectedDeal] = useState(null);
  const [selectedDealItems, setSelectedDealItems] = useState([]);

  const handleDealSelection = (index) => {
    const selectedDeal = vendor.deals[index];
    setSelectedDeal(selectedDeal);

    setSelectedDealItems(selectedDeal.items || []);
  };

  const [selectedSalonsDeal, setSelectedSalonsDeal] = useState(null);
  const [selectedSalonsDealItems, setSelectedSalonsDealItems] = useState([]);

  const handleSalonsDealSelection = (index) => {
    const selectedSalonsDeal = vendor.salonsdeals[index];
    setSelectedSalonsDeal(selectedSalonsDeal);

    setSelectedSalonsDealItems(selectedSalonsDeal.items || []);
  };


  const [selectedSalonsMenuItems, setSelectedSalonsMenuItems] = useState([]);

  const handleSalonsMenuItemSelection = (index) => {
    if (selectedSalonsMenuItems.includes(index)) {
      setSelectedSalonsMenuItems(selectedSalonsMenuItems.filter((item) => item !== index));
    } else {
      setSelectedSalonsMenuItems([...selectedSalonsMenuItems, index]);
    }
  };


  const [selectedMenuItems, setSelectedMenuItems] = useState([]);

  const handleMenuItemSelection = (index) => {
    if (selectedMenuItems.includes(index)) {
      setSelectedMenuItems(selectedMenuItems.filter((item) => item !== index));
    } else {
      setSelectedMenuItems([...selectedMenuItems, index]);
    }
  };


  const [userAuthenticated, setUserAuthenticated] = useState(false);
  const [isOrderFormOpen, setOrderFormOpen] = useState(false);
  const navigate = useNavigate();

  const checkUserAuthentication = () => {
    return !!localStorage.getItem('jwtToken');
  };

  useEffect(() => {
    const userEmail = localStorage.getItem('userEmail');

    if (userEmail) {
      axios.get(`http://localhost:9003/vendor/orders?email=${userEmail}`)
        .then((response) => {
          console.log('Received Orders Data:', response.data);
          setOrders(response.data);
        })
        .catch((error) => {
          console.error('Error fetching user orders:', error);
        });
    }
  }, []);

  const handleSubmitReview = () => {
    const userEmail = localStorage.getItem('userEmail');
    axios
      .post(`http://localhost:9002/vendors/${id}/saveReview`, { reviewText, userEmail })
      .then((response) => {
        alert('Review submitted successfully');
        setReviewText('');
      })
      .catch((error) => {
        console.error('Error submitting review:', error);
        alert('Failed to submit review. Please try again.');
      });
  };



  useEffect(() => {
    axios.get(`http://localhost:9002/vendors/${id}/reviews`)
      .then((response) => {
        setReviews(response.data);
      })
      .catch((error) => {
        console.error('Error fetching reviews:', error);
      });
  }, [id]);




  const handleRatingChange = (newRating) => {
    setUserRating(newRating);
  };

  const saveRating = () => {
    if (userRating > 0) {
      if (userAuthenticated) {
        axios
          .post(`http://localhost:9002/vendors/${id}/saveRating`, { rating: userRating })
          .then((response) => {
            alert('Rating submitted successfully');

          })
          .catch((error) => {
            console.error('Error saving rating:', error);
            alert('Failed to submit rating. Please try again.');
          });
      } else {
        localStorage.setItem('intendedRating', userRating);
        navigate('/login');
      }
    } else {
      alert('Please select a rating before submitting.');
    }
  };

  useEffect(() => {
    const isAuthenticated = checkUserAuthentication();
    setUserAuthenticated(isAuthenticated);

    fetch(`http://localhost:9002/vendors/${id}`)
      .then((response) => response.json())
      .then((data) => {
        setVendor(data);
      })
      .catch((error) => {
        console.error('Error fetching vendor details:', error);
      });
  }, [id]);

  const [isOrderPlaced, setIsOrderPlaced] = useState(false);
  const handleOrderClick = (e) => {
    e.preventDefault();
    if (userAuthenticated) {
      setOrderFormOpen(true);
    } else {
      localStorage.setItem('intendedOrder', JSON.stringify(orderData));
      navigate('/login');
    }
    setIsOrderPlaced(true);
  };


  const handlePlaceOrder = useCallback(() => {
    const userEmail = localStorage.getItem('userEmail');
    if (userAuthenticated) {
      const deliveryDate = prompt('Enter delivery date (YYYY-MM-DD):');
      const deliveryTime = prompt('Enter delivery time:');
      const deliveryAddress = prompt('Enter delivery address:');

      const selectedMenuItemsData = selectedMenuItems.map(index => {
        const selectedItem = vendor.menuItems[index];
        return {
          name: selectedItem.name,
          price: selectedItem.price,
        };
      });

      const selectedSalonsMenuItemsData = selectedSalonsMenuItems.map(index => {
        const selectedItem = vendor.salonsmenuItems[index];
        return {
          name: selectedItem.name,
          price: selectedItem.price,
        };
      });

      axios
        .post(
          'http://localhost:9003/orders',
          {
            vendorService: vendor.service,
            email: vendor.email,
            userEmail: userEmail,
            brand: vendor.brand,
            name: orderData.name,
            contactNumber: orderData.contactNumber,
            ...(orderData.quantity && { quantity: orderData.quantity }),
            selectedMenuItems: selectedMenuItemsData,
            selectedCar: {
              name: selectedCar ? selectedCar.name : '',
              price: selectedCar ? selectedCar.price : '',
              image: {
                data: selectedCar && selectedCar.image ? selectedCar.image.data : '', 
                contentType: selectedCar && selectedCar.image ? selectedCar.image.contentType : '',
                filename: selectedCar && selectedCar.image ? selectedCar.image.filename : '',
              }
            },
            selectedFlorist: {
              name: selectedFlorist ? selectedFlorist.name : '',
              price: selectedFlorist ? selectedFlorist.price : '',
              image: {
                data: selectedFlorist && selectedFlorist.image ? selectedFlorist.image.data : '', 
                contentType: selectedFlorist && selectedFlorist.image ? selectedFlorist.image.contentType : '',
                filename: selectedFlorist && selectedFlorist.image ? selectedFlorist.image.filename : '',
              }
            },
            selectedHouseClean: {
              name: selectedHouseClean ? selectedHouseClean.name : '',
              price: selectedHouseClean ? selectedHouseClean.price : '',
              image: {
                data: selectedHouseClean && selectedHouseClean.image ? selectedHouseClean.image.data : '', 
                contentType: selectedHouseClean && selectedHouseClean.image ? selectedHouseClean.image.contentType : '',
                filename: selectedHouseClean && selectedHouseClean.image ? selectedHouseClean.image.filename : '',
              }
            },
            selectedDecoration: {
              price: selectedDecoration ? selectedDecoration.price : '',
              image: {
                data: selectedDecoration && selectedDecoration.image ? selectedDecoration.image.data : '',
                contentType: selectedDecoration && selectedDecoration.image ? selectedDecoration.image.contentType : '',
                filename: selectedDecoration && selectedDecoration.image ? selectedDecoration.image.filename : '',
              }
            },
            selectedCake: {
              name: selectedCake ? selectedCake.name : '',
              price: selectedCake ? selectedCake.price : '',
              image: {
                data: selectedCake && selectedCake.image ? selectedCake.image.data : '',
                contentType: selectedCake && selectedCake.image ? selectedCake.image.contentType : '',
                filename: selectedCake && selectedCake.image ? selectedCake.image.filename : '',
              }
            },
            selectedCard: {
              name: selectedCard ? selectedCard.name : '',
              price: selectedCard ? selectedCard.price : '',
              image: {
                data: selectedCard && selectedCard.image ? selectedCard.image.data : '',
                contentType: selectedCard && selectedCard.image ? selectedCard.image.contentType : '',
                filename: selectedCard && selectedCard.image ? selectedCard.image.filename : '',
              }
            },
            selectedDeal: {
              name: selectedDeal ? selectedDeal.name : '',
              price: selectedDeal ? selectedDeal.price : '',
              items: selectedDealItems.map((item) => ({ name: item.name })),
            },
            selectedSalonsMenuItems: selectedSalonsMenuItemsData,
            selectedSalonsDeal: {
              name: selectedSalonsDeal ? selectedSalonsDeal.name : '',
              price: selectedSalonsDeal ? selectedSalonsDeal.price : '',
              items: selectedSalonsDealItems.map((item) => ({ name: item.name })),
            },
            selectedMarquee: {
              name: selectedMarquee ? selectedMarquee.name : '',
              price: selectedMarquee ? selectedMarquee.price : '',
            },
            selectedImage: {
              data: selectedImage ? selectedImage.data : '', 
              contentType: selectedImage ? selectedImage.contentType : '',
              filename: selectedImage ? selectedImage.filename : '',
            },
            selectedHenna: {
              price: selectedHenna ? selectedHenna.price : '',
              image: {
                data: selectedHenna && selectedHenna.image ? selectedHenna.image.data : '',
                contentType: selectedHenna && selectedHenna.image ? selectedHenna.image.contentType : '',
                filename: selectedHenna && selectedHenna.image ? selectedHenna.image.filename : '',
              }
            },
            selectedPhotography: {
              name: selectedPhotography ? selectedPhotography.name : '',
              price: selectedPhotography ? selectedPhotography.price : '',
            },
            selectedPhotographyPackage: {
              name: selectedPhotographyPackage ? selectedPhotographyPackage.name : '',
              price: selectedPhotographyPackage ? selectedPhotographyPackage.price : '',
              items: selectedPhotographyPackageItems.map((item) => ({ name: item.name })),
            },
            selectedMusic: {
              name: selectedMusic ? selectedMusic.name : '',
              price: selectedMusic ? selectedMusic.price : '',
            },
            deliveryDate,
            deliveryTime,
            deliveryAddress,
          },
          {
            headers: {
              'Content-Type': 'application/json',
            },
          }
        )
        .then((response) => {
          alert('Order placed successfully! We will contact you shortly!!!');
          console.log('User email to be sent to the server:', userEmail);
          setOrderData({
            name: '',
            contactNumber: '',
            selectedDeal: {
              name: "",
              price: "",
              items: "",
            },
            selectedMarquee: {
              name: '',
              price: '',
            },
            selectedDecoration:[],
            selectedCake: {
              name: '',
              price: '',
            },
            selectedMusic: {
              name: "",
              price: "",
            },
          });
        })
        .catch((error) => {
          if (error.response) {
            {
              navigate('/login');
            }
          }
        });
    } else {
      localStorage.setItem('intendedOrder', JSON.stringify(orderData));
      navigate('/login');
    }
  }, [userAuthenticated, vendor, orderData, setOrderData, navigate, selectedDeal, selectedDealItems, selectedMarquee]);


  if (!vendor) {
    return <div>Loading...</div>;
  }

  return (
    <>
      <div className="vendor-image">
        {vendor.service && (
          <img
            src={serviceImages[vendor.service]}
            alt={`Image for ${vendor.service}`}
            className="service-image"
          />
        )}
      </div><>
        <div className='vendor-container1'>
          <div className="vendor-details">
            <div className="history-tilen">
              <div className="vendor-header">
                <p className="vendor-owned-by">
                  <span className="heading-button-style">Owner:</span><span className='vendordata'>{vendor.name}</span>
                </p>
              </div>
            </div>
            <div className="history-tilen">
              <div className="vendor-contact">

                <div className="d-flex justify-content-center align-items-center flex-grow-1">
                  <h1 className="navbar-brand display-h1 text-uppercase fw-bold mb-1" style={{ fontSize: '24px', fontFamily: 'italic', color: 'black' }}>{vendor.brand}</h1>
                </div>
                <p className="vendor-email">
                  <span className="heading-button-style">Email:</span><span className='vendordata'>{vendor.email}</span>
                </p>
                <p className="vendor-contact-number">
                  <span className="heading-button-style">Contact Number:</span> <span className='vendordata'>{vendor.contactNumber}</span>
                </p>
                <p className="vendor-address">
                  <span className="heading-button-style">Office Address:</span> <span className='vendordata'>{vendor.officeaddress}</span>
                </p>
              </div>
            </div>
          </div>
          <div className="image-containers">
            <div className="imagess">
              {vendor.image ? (
                <img
                  src={`http://localhost:9002/uploads/${vendor.image.filename}`}
                  alt="images"
                  className="medias" />
              ) : (
                <p>No Image Available</p>
              )}
            </div>
            <div className='history-tiles'>
              <p className="vendor-starting-price">
                <span className="heading-button-style">Starting Price: {vendor.startingPrice} Rs</span>
              </p>
            </div>
          </div>
        </div>

        <div>
          <div className='vendor-container'>
            <div className="history-tiled">
              <div className="vendor-portfolio">
                <p className="vendor-introduction">
                  <div className="heading-button-style">Description:</div> <div>{vendor.intro}</div>
                </p>
              </div>
            </div>
            <div className="history-tilep">
              <div className="vendor-portfolio">
                <p className="vendor-previous-projects">
                  <div className="heading-button-style">Previous Projects:</div> <div>{vendor.previousProjects}</div>
                </p>
              </div>
            </div>

            <div className="history-tile1">
              <div className="vendor-portfolio">
                <div className="heading-button-style">Reviews for {vendor.brand}</div>
                {reviews.map((review) => (
                  <div key={review._id} className="review">
                    <p style={{ fontWeight: 'bold' }}>User: {review.userEmail}</p>
                    <p>{review.reviewText}</p>
                  </div>
                ))}
              </div>
            </div>




            {Array.isArray(vendor.carDecor) && vendor.carDecor.length > 0 && (
              <div className="history-tile1">
                <div className="vendor-deals">
                  <h3 className='heading'>Select a decoration:</h3>
                  {vendor.carDecor.map((decoration, index) => (
                    <div key={index} className="image-containers2">
                      <input
                        type="radio"
                        id={`decoration${index}`}
                        name="selectedDecoration"
                        value={decoration.filename}
                        onChange={() => handleDecorationSelection(index)}
                        checked={selectedDecoration === decoration} />
                      <div className="imagess2">
                        {decoration.image ? (
                          <img
                            src={`http://localhost:9002/uploads/${decoration.image.filename}`}
                           
                            className="medias" />
                        ) : (
                          <p>No Image Available</p>
                        )}
                      </div>
                      <div className='history-tile2'>
                        <p className="vendor-starting-price">
                          <h6 > {decoration.price} Rs</h6>
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {Array.isArray(vendor.hennaArtist) && vendor.hennaArtist.length > 0 && (
              <div className="history-tile1">
                <div className="vendor-deals">
                  <h3 className='heading'>Select a design:</h3>
                  {vendor.hennaArtist.map((hennaArtist, index) => (
                    <div key={index} className="image-containers2">
                      <input
                        type="radio"
                        id={`decoration${index}`}
                        name="selectedHenna"
                        value={hennaArtist.filename}
                        onChange={() => handleHennaSelection(index)}
                        checked={selectedHenna === hennaArtist} />
                      <div className="imagess2">
                        {hennaArtist.image ? (
                          <img
                            src={`http://localhost:9002/uploads/${hennaArtist.image.filename}`}
                         
                            className="medias" />
                        ) : (
                          <p>No Image Available</p>
                        )}
                      </div>
                      <div className='history-tile2'>
                        <p className="vendor-starting-price">
                          <h6 > {hennaArtist.price} Rs</h6>
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}


            {Array.isArray(vendor.photographyStyle) && vendor.photographyStyle.length > 0 && (
              <div className="history-tile1">
                <div className="vendor-deals">
                  <h3 className='heading'>Select a Style:</h3>
                  <div className="marquee-selection">
                    {vendor.photographyStyle.map((photograpgh, index) => (
                      <div key={index} className="marquee-option">
                        <input
                          type="radio"
                          name="selectedPhotography"
                          value={index}
                          onChange={() => handlePhotographySelection(index)}
                          checked={selectedPhotography === photograpgh} />
                        <p className="capacity">{photograpgh.name}</p>
                        <p className="price"> Price: {photograpgh.price}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {Array.isArray(vendor.photographypackage) && vendor.photographypackage.length > 0 && (
              <div className="history-tile1">
                <div className="vendor-deals">
                  <h3 className='heading'>Packages:</h3>
                  {vendor.photographypackage.map((photographypackage, index) => (
                    <div key={index} className="vendor-deal">
                      <input
                        type="radio"
                        name="selectedPhotographyPackage"
                        value={index}
                        onChange={() => handlePhotographyPackageSelection(index)}
                        checked={selectedPhotographyPackage === photographypackage} />
                      <div>
                        Package {index + 1}: {photographypackage.name} - Price: {photographypackage.price}
                      </div>
                      {Array.isArray(photographypackage.items) && photographypackage.items.length > 0 && (
                        <ul>
                          {photographypackage.items.map((item, itemIndex) => (
                            <li key={itemIndex} className="vendor-deal-item">
                              {item.name}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {Array.isArray(vendor.musicDjs) && vendor.musicDjs.length > 0 && (
              <div className="history-tile1">
                <div className="vendor-deals">
                  <h3 className='heading'>Select a Style:</h3>
                  <div className="marquee-selection">
                    {vendor.musicDjs.map((music, index) => (
                      <div key={index} className="marquee-option">
                        <input
                          type="radio"
                          name="selectedMusic"
                          value={index}
                          onChange={() => handleMusicSelection(index)}
                          checked={selectedMusic === music} />
                        <p className="capacity">{music.name}</p>
                        <p className="price">Price: {music.price}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {Array.isArray(vendor.marqueeCapacity) && vendor.marqueeCapacity.length > 0 && (
              <div className="history-tile1">
                <div className="vendor-deals">

                  <h3 className='heading'>Select a Marquee:</h3>
                  <div className="marquee-selection">
                    {vendor.marqueeCapacity.map((marquee, index) => (
                      <div key={index} className="marquee-option">
                        <input
                          type="radio"
                          name="selectedMarquee"
                          value={index}
                          onChange={() => handleMarqueeSelection(index)}
                          checked={selectedMarquee === marquee} />
                        <div>
                          <p className="capacity">Capacity: {marquee.name}</p>
                          <p className="price">Price: {marquee.price}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                  <h3 className='heading'>Select a Decoration:</h3>
                  {vendor.marqueeDecorImages.map((image, index) => (
                    <div key={index} className="image-containers2">
                      <input
                        type="radio"
                        id={`image${index}`}
                        name="selectedImage"
                        value={image.filename}
                        onChange={() => handleMarqueeDecorSelection(index)}
                        checked={selectedImage === image} />
                      <div className="imagess2" label htmlFor={`image${index}`}>
                        <img
                          src={`http://localhost:9002/uploads/${image.filename}`}
                          alt={`Marquee Decor Image ${index + 1}`}
                          className="medias" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {Array.isArray(vendor.cakesnSweets) && vendor.cakesnSweets.length > 0 && (
              <div className="history-tile1">
                <div className="vendor-deals">
                  <h3 className='heading'>Select a Cake:</h3>
                  {vendor.cakesnSweets.map((cake, index) => (
                    <div key={index} className="image-containers2">
                      <input
                        type="radio"
                        name="selectedCake"
                        value={index}
                        onChange={() => handleCakeSelection(index)}
                        checked={selectedCake === cake} />
                      <div className="imagess2">
                        {cake.image ? (
                          <img
                            src={`http://localhost:9002/uploads/${cake.image.filename}`}
                            alt={`Cake: ${cake.name}`}
                            className="medias" />
                        ) : (
                          <p>No Image Available</p>
                        )}
                      </div>
                      <div className='history-tile2'>
                        <p className="vendor-starting-price">
                          <h6 style={{ paddingLeft: '150px' }}>{cake.name}</h6>
                          <h6 style={{ paddingLeft: '150px' }}> {cake.price} Rs</h6>
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {Array.isArray(vendor.weddingCards) && vendor.weddingCards.length > 0 && (
              <div className="history-tile1">
                <div className="vendor-deals">
                  <h3 className='heading'>Select a Card:</h3>
                  {vendor.weddingCards.map((card, index) => (
                    <div key={index} className="image-containers2">
                      <input
                        type="radio"
                        name="selectedCard"
                        value={index}
                        onChange={() => handleCardSelection(index)}
                        checked={selectedCard === card} />
                      <div className="imagess2">
                        {card.image ? (
                          <img
                            src={`http://localhost:9002/uploads/${card.image.filename}`}
                            alt={`Card: ${card.name}`}
                            className="medias" />
                        ) : (
                          <p>No Image Available</p>
                        )}
                      </div>
                      <div className='history-tile2'>
                        <p className="vendor-starting-price">
                          <h6 style={{ paddingLeft: '10px' }}>{card.name}</h6>
                          <h6 style={{ paddingLeft: '10px' }}> {card.price} Rs</h6>
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}



            {Array.isArray(vendor.carService) && vendor.carService.length > 0 && (
              <div className="history-tile1">
                <div className="vendor-deals">
                  <h3 className='heading'>Select a Car:</h3>
                  {vendor.carService.map((carservice, index) => (
                    <div key={index} className="image-containers2">
                      <input
                        type="radio"
                        name="selectedCar"
                        value={index}
                        onChange={() => handleCarSelection(index)}
                        checked={selectedCar === carservice} />
                      <div className="imagess2">
                        {carservice.image ? (
                          <img
                            src={`http://localhost:9002/uploads/${carservice.image.filename}`}
                            alt={`Car: ${carservice.name}`}
                            className="medias" />
                        ) : (
                          <p>No Image Available</p>
                        )}
                      </div>
                      <div className='history-tile2'>
                        <p className="vendor-starting-price">
                          <h6 >{carservice.name}</h6>
                          <h6 > {carservice.price} Rs</h6>
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}



            {Array.isArray(vendor.florist) && vendor.florist.length > 0 && (
              <div className="history-tile1">
                <div className="vendor-deals">
                  <h3 className='heading'>Select a Florist:</h3>
                  {vendor.florist.map((florist, index) => (
                    <div key={index} className="image-containers2">
                      <input
                        type="radio"
                        name="selectedFlorist"
                        value={index}
                        onChange={() => handleFloristSelection(index)}
                        checked={selectedFlorist === florist} />
                      <div className="imagess2">
                        {florist.image ? (
                          <img
                            src={`http://localhost:9002/uploads/${florist.image.filename}`}
                            alt={`Cake: ${florist.name}`}
                            className="medias" />
                        ) : (
                          <p>No Image Available</p>
                        )}
                      </div>
                      <div className='history-tile2'>
                        <p className="vendor-starting-price">
                          <h6 style={{ paddingLeft: '10px' }}>{florist.name}</h6>
                          <h6 style={{ paddingLeft: '10px' }}> {florist.price} Rs</h6>
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {Array.isArray(vendor.houseClean) && vendor.houseClean.length > 0 && (
              <div className="history-tile1">
                <div className="vendor-deals">
                  <h3 className='heading'>Select a Service:</h3>
                  {vendor.houseClean.map((houseClean, index) => (
                    <div key={index} className="image-containers2">
                      <input
                        type="radio"
                        name="selectedHouseClean"
                        value={index}
                        onChange={() => handleHouseCleanSelection(index)}
                        checked={selectedHouseClean === houseClean} />
                      <div className="imagess2">
                        {houseClean.image ? (
                          <img
                            src={`http://localhost:9002/uploads/${houseClean.image.filename}`}
                            alt={`Clean: ${houseClean.name}`}
                            className="medias" />
                        ) : (
                          <p>No Image Available</p>
                        )}
                      </div>
                      <div className='history-tile2'>
                        <p className="vendor-starting-price">
                          <h6 style={{ paddingLeft: '10px' }}>{houseClean.name}</h6> <h6 style={{ paddingLeft: '10px' }}> {houseClean.price} Rs</h6>
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {Array.isArray(vendor.deals) && vendor.deals.length > 0 && (
              <div className="history-tile1">
                <div className="vendor-deals">
                  <p className="vendor-deals-title">
                    <h3 className="heading">Deals:</h3>
                  </p>
                  {vendor.deals.map((deal, index) => (
                    <div key={index} className="vendor-deal" >
                      <input
                        type="radio"
                        name="selectedDeal"
                        value={index}
                        onChange={() => handleDealSelection(index)}
                        checked={selectedDeal === deal} />
                      <div style={{ color: 'black' }}>
                        Deal {index + 1}: {deal.name} - Price: {deal.price}
                      </div>
                      {Array.isArray(deal.items) && deal.items.length > 0 && (
                        <ul>
                          {deal.items.map((item, itemIndex) => (
                            <li key={itemIndex} className="vendor-deal-item">
                              {item.name}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {Array.isArray(vendor.menuItems) && vendor.menuItems.length > 0 && (
              <div className="history-tile1">
                <div className="vendor-menu">
                  <p className="vendor-menu-title">
                    <h3 className="heading">Ads On:</h3>
                  </p>
                  <ul>
                    <div className="menu">
                      {vendor.menuItems.map((menuItem, index) => (
                        <div key={index} className="menu-item">
                          <input
                            type="checkbox"
                            name={`selectedMenuItem_${index}`}
                            value={index}
                            onChange={() => handleMenuItemSelection(index)}
                            checked={selectedMenuItems.includes(index)}
                          />
                          <p className="menu-item-name">{menuItem.name}</p>
                          <p className="menu-item-price">Price: {menuItem.price}</p>
                        </div>
                      ))}
                    </div>
                  </ul>
                </div>
              </div>
            )}


            {Array.isArray(vendor.salonsdeals) && vendor.salonsdeals.length > 0 && (
              <div className="history-tile1">
                <div className="vendor-deals">
                  <p className="vendor-deals-title">
                    <h3 className="heading">Deals:</h3>
                  </p>
                  {vendor.salonsdeals.map((Salonsdeal, index) => (
                    <div key={index} className="vendor-deal">
                      <input
                        type="checkbox"
                        name="selectedSalonsDeal"
                        value={index}
                        onChange={() => handleSalonsDealSelection(index)}
                        checked={selectedSalonsDeal === Salonsdeal} />
                      <div>
                        Deal {index + 1}: {Salonsdeal.name} - Price: {Salonsdeal.price}
                      </div>
                      {Array.isArray(Salonsdeal.items) && Salonsdeal.items.length > 0 && (
                        <ul>
                          {Salonsdeal.items.map((item, itemIndex) => (
                            <li key={itemIndex} className="vendor-deal-item">
                              {item.name}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

        
            {Array.isArray(vendor.salonsmenuItems) && vendor.salonsmenuItems.length > 0 && (
              <div className="history-tile1">
                <div className="vendor-menu">
                  <p className="vendor-menu-title">
                    <h3 className="heading">Menu:</h3>
                  </p>
                  <ul>
                    <div className="menu">
                      {vendor.salonsmenuItems.map((salonsmenuItem, index) => (
                        <div key={index} className="menu-item">
                          <input
                            type="checkbox"
                            name={`selectedSalonsMenuItem_${index}`}
                            value={index}
                            onChange={() => handleSalonsMenuItemSelection(index)}
                            checked={selectedSalonsMenuItems.includes(index)} />
                          <p className="menu-item-name">{salonsmenuItem.name}</p>
                          <p className="menu-item-price">Price: {salonsmenuItem.price}</p>
                        </div>
                      ))}
                    </div>
                  </ul>
                </div>
              </div>
            )}
            <><div className="history-tiled" style={{ marginTop: '50px' }}>
              <div className="review-form">
                <p>If you have successfully recieved order!!!</p>
                <h2 className="heading-button-style">Rate this vendor</h2>
                <div className="star-rating-container">
                  <StarRating rating={userRating} onRatingChange={handleRatingChange} />
                </div>
                <div>
                  <button onClick={saveRating} className="place-order-button">Submit Rating</button>
                </div>
              </div>

            </div><div className="history-tilep" style={{ marginTop: '50px' }}>
                <div className="review-form">
                  <h2 className="heading-button-style">Write a Review</h2>
                  <textarea
                    placeholder="Write your review here"
                    value={reviewText}
                    className="form-control"
                    onChange={(e) => setReviewText(e.target.value)} />
                  <button onClick={handleSubmitReview} className="place-order-button">Submit Review</button>
                </div>
              </div></>
          </div>

          <div className="center-container">
            {!isOrderPlaced && (
              <button onClick={handleOrderClick} className="place-orderbutton">
                Place Order
              </button>
            )}
          </div>


          {isOrderFormOpen && (
            <><h3 className="place-order-button" style={{ marginRight: '250px', marginTop: '50px' }}>Order Details</h3>
              <div className="centered-input-container">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Your Name"
                  value={orderData.name}
                  onChange={(e) => setOrderData({ ...orderData, name: e.target.value })} />
                <input
                  type="text"
                  className="form-control"
                  placeholder="Contact Number"
                  value={orderData.contactNumber}
                  onChange={(e) => setOrderData({ ...orderData, contactNumber: e.target.value })} />


                {selectedPhotography && (
                  <div>
                    <h3 className="form-control" style={{ marginTop: '15px', fontWeight: 'bold' }}>Selected Photograpghy:</h3>
                    {selectedPhotography.name && <p>Capacity: {selectedPhotography.name}</p>}
                    {selectedPhotography.price && <p>Price: {selectedPhotography.price}</p>}
                  </div>
                )}

                {selectedPhotographyPackage && (
                  <div>
                    <p className="form-control" style={{ marginTop: '15px', fontWeight: 'bold' }}>Selected Package: {selectedPhotographyPackage.name}</p>
                    <div className="form-control">
                      <p>Selected Package Price: {selectedPhotographyPackage.price}</p>
                      <p>Selected Package Items:</p>
                      <ul>
                        {selectedPhotographyPackageItems.map((item, itemIndex) => (
                          <div key={itemIndex}>{item.name}</div>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}

                {selectedMusic && (
                  <div>
                    <h3 className="form-control" style={{ marginTop: '15px', fontWeight: 'bold' }}>Selected Event:</h3>
                    {selectedMusic.name && <p>Event: {selectedMusic.name}</p>}
                    {selectedMusic.name && <p>Capacity: {selectedMusic.price}</p>}
                  </div>
                )}


                {selectedMarquee && (
                  <div>
                    <h3 className="form-control" style={{ marginTop: '15px', fontWeight: 'bold' }}>Selected Marquee:</h3>
                    <div className="form-control">
                      {selectedMarquee.name && <p>Capacity: {selectedMarquee.name}</p>}
                      {selectedMarquee.price && <p>Price: {selectedMarquee.price}</p>}
                    </div>
                  </div>
                )}

                {selectedImage && (
                  <div>
                    <h3 className="form-control" style={{ marginTop: '15px', fontWeight: 'bold' }}>Selected Decoration:</h3>
                    <div className="form-control" style={{ marginTop: '15px' }}>
                      <div className='imagess2'>
                        <img
                          src={`http://localhost:9002/uploads/${selectedImage.filename}`}
                          alt="Selected Decoration"
                          className="medias" />
                      </div>
                    </div>
                  </div>
                )}

                {selectedHenna && (
                  <div>
                    <h3 className="form-control" style={{ marginTop: '15px', fontWeight: 'bold' }}>Selected Design:</h3>
                    {selectedHenna.price && <p>Price: {selectedHenna.price}</p>}
                    <div className="form-control" style={{ marginTop: '15px' }}>
                      <div className='imagess2'>
                        <img
                          src={`http://localhost:9002/uploads/${selectedHenna.image.filename}`}
                          alt="Selected Design"
                          className="medias" />
                      </div>
                    </div>
                  </div>
                )}

                {selectedDecoration && (
                  <div>
                    <h3 className="form-control" style={{ marginTop: '15px', fontWeight: 'bold' }}>Selected Design:</h3>
                    {selectedDecoration.price && <p>Price: {selectedDecoration.price}</p>}
                    <div className="form-control" style={{ marginTop: '15px' }}>
                      <div className='imagess2'>
                        <img
                          src={`http://localhost:9002/uploads/${selectedDecoration.image.filename}`}
                          alt="Selected Design"
                          className="medias" />
                      </div>
                    </div>
                  </div>
                )}




                {selectedCake && (
                  <div>
                    <h3 className="form-control" style={{ marginTop: '15px', fontWeight: 'bold' }}>Selected Cake:</h3>
                    <div className="form-control"><p>Cake: {selectedCake.name}</p>
                      <p>Price: {selectedCake.price}</p></div>
                    <div className="form-control" style={{ marginTop: '15px' }}>
                      <div className='imagess2'>
                        <img
                          src={`http://localhost:9002/uploads/${selectedCake.image.filename}`}
                          alt="Selected Cake"
                          className="medias" />
                      </div>
                    </div>
                  </div>
                )}

                {selectedCard && (
                  <div>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Quantity"
                      value={orderData.quantity}
                      onChange={(e) => setOrderData({ ...orderData, quantity: e.target.value })} />
                    <h3 className="form-control" style={{ marginTop: '15px', fontWeight: 'bold' }}>Selected Card:</h3>
                    <div className="form-control"><p>Cake: {selectedCard.name}</p>
                      <p>Price: {selectedCard.price}</p></div>
                    <div className="form-control" style={{ marginTop: '15px' }}>
                      <div className='imagess2'>
                        <img
                          src={`http://localhost:9002/uploads/${selectedCard.image.filename}`}
                          alt="Selected Card"
                          className="medias" />
                      </div>
                    </div>
                  </div>
                )}

                {selectedCar && (
                  <div>
                    <h3 className="form-control" style={{ marginTop: '15px', fontWeight: 'bold' }}>Selected Car:</h3>
                    <div className="form-control"><p>Car: {selectedCar.name}</p>
                      <p>Price: {selectedCar.price}</p></div>
                    <div className="form-control" style={{ marginTop: '15px' }}>
                      <div className='imagess2'>
                        <img
                          src={`http://localhost:9002/uploads/${selectedCar.image.filename}`}
                          alt="Selected Car"
                          className="medias" />
                      </div>
                    </div>
                  </div>
                )}

                {selectedFlorist && (
                  <div>
                    <h3 className="form-control" style={{ marginTop: '15px', fontWeight: 'bold' }}>Selected Flowers:</h3>
                    <div className="form-control">
                      <p>Flowers: {selectedFlorist.name}</p>
                      <p>Price: {selectedFlorist.price}</p>
                    </div>
                    <div className="form-control" style={{ marginTop: '15px' }}>
                      <div className='imagess2'>
                        <img
                          src={`http://localhost:9002/uploads/${selectedFlorist.image.filename}`}
                          alt="Selected Florist"
                          className="medias" />
                      </div>
                    </div>
                  </div>
                )}

                {selectedHouseClean && (
                  <div>
                    <h3 className="form-control" style={{ marginTop: '15px', fontWeight: 'bold' }}>Selected:</h3>
                    <div className="form-control">
                      <p>Service: {selectedHouseClean.name}</p>
                      <p>Price: {selectedHouseClean.price}</p>
                    </div>
                    <div className="form-control" style={{ marginTop: '15px' }}>
                      <div className='imagess2'>
                        <img
                          src={`http://localhost:9002/uploads/${selectedHouseClean.image.filename}`}
                          alt="Selected HouseClean"
                          className="medias" />
                      </div>
                    </div>
                  </div>
                )}

                {selectedSalonsDeal && (
                  <div>
                    <p className="form-control" style={{ marginTop: '15px', fontWeight: 'bold' }}>Selected Deal: {selectedSalonsDeal.name}</p>
                    <p>Selected Deal Price: {selectedSalonsDeal.price}</p>
                    <p>Selected Deal Items:</p>
                    <div className="form-control">
                      <ul>
                        {selectedSalonsDealItems.map((item, itemIndex) => (
                          <li key={itemIndex}>{item.name}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}


                {selectedSalonsMenuItems.length > 0 && (
                  <div>
                    <p className="form-control" style={{ marginTop: '15px', fontWeight: 'bold' }}>Selected Menu Items:</p>
                    <div className="form-control">
                      <ul>
                        {selectedSalonsMenuItems.map((selectedIndex, itemIndex) => (
                          <li key={itemIndex}>{vendor.salonsmenuItems[selectedIndex].name}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}


                {selectedDeal && (
                  <div>
                    <p className="form-control" style={{ marginTop: '15px', fontWeight: 'bold' }}>Selected Deal: {selectedDeal.name}</p>
                    <div className="form-control">
                      <p>Selected Deal Price: {selectedDeal.price}</p>
                      <p>Selected Deal Items:</p>
                      <ul>
                        {selectedDealItems.map((item, itemIndex) => (
                          <div key={itemIndex}>{item.name}</div>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}

                {selectedMenuItems.length > 0 && (
                  <div>
                    <p className="form-control" style={{ marginTop: '15px', fontWeight: 'bold' }}>Selected Menu Items:</p>
                    <div className="form-control">
                      <ul>
                        {selectedMenuItems.map((selectedIndex, itemIndex) => (
                          <div key={itemIndex}>
                            <p>
                              {vendor.menuItems[selectedIndex].name} -
                              Price: {vendor.menuItems[selectedIndex].price}
                            </p>
                          </div>
                        ))}
                      </ul>
                    </div>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Quantity"
                      value={orderData.quantity}
                      onChange={(e) => setOrderData({ ...orderData, quantity: e.target.value })} />
                  </div>
                )}
                <button onClick={handlePlaceOrder} className="place-orderbutton">
                  Confirm Order
                </button>
              </div></>
          )}

        </div></></>
  );
}

export default VendorDetail;

/*<div className="col md-12">
            <nav className=" black-bg navbar navbar-expand-md justify-content-center ">

              <div>
                <Link to="/" style={{ padding: '7px', fontSize: '14px', textDecoration: 'none', color: 'white' }}>Back</Link>
              </div>

              <div className="d-flex justify-content-center align-items-center flex-grow-1">
                <h1 className="navbar-brand display-h1 text-uppercase fw-bold mb-2" style={{ padding: '15px', fontSize: '34px', color: 'white' }}>{vendor.brand}</h1>
              </div>

            </nav>
          </div>*/
import React, { useState, useEffect } from 'react';
import Axios from 'axios';
import axios from 'axios';
import { Link } from 'react-router-dom';
import './dashboarduv.css';
import './index.css';
import VendorDetail from './vendordetail';

function VendorDashboard() {
    const [vendor, setVendor] = useState(null);
    const [reviews, setReviews] = useState([]);

    const handleDeleteDeal = (index) => {
        const updatedDeals = [...vendor.deals];
        updatedDeals.splice(index, 1);

        const updatedSalonsDeals = [...vendor.salonsdeals];
        updatedSalonsDeals.splice(index, 1);

        const updatedPhotographyPackage = [...vendor.photographypackage];
        updatedPhotographyPackage.splice(index, 1);

        setVendor((prevData) => ({
            ...prevData,
            deals: updatedDeals,
            salonsdeals: updatedSalonsDeals,
            photographypackage: updatedPhotographyPackage,
        }));

        const vendorEmail = localStorage.getItem('vendorEmail');
        axios
            .delete(`http://localhost:9002/vendors/deleteDeal`, {
                data: { email: vendorEmail, dealIndex: index },
            })
            .then((response) => {
                console.log(response.data);
            })
            .catch((error) => {
                console.error('Error deleting deal:', error);
            });
    };

    const handleDeleteMenuItem = (index) => {
        const updatedMenuItems = [...vendor.menuItems];
        updatedMenuItems.splice(index, 1);

        const updatedSalonsMenuItems = [...vendor.salonsmenuItems];
        updatedSalonsMenuItems.splice(index, 1);

        const updatedPhotographyStyles = [...vendor.photographyStyle];
        updatedPhotographyStyles.splice(index, 1);

        const updatedMarqueeCapacity = [...vendor.marqueeCapacity];
        updatedMarqueeCapacity.splice(index, 1);

        const updatedMusicDjs = [...vendor.musicDjs];
        updatedMusicDjs.splice(index, 1);

        setVendor((prevData) => ({
            ...prevData,
            menuItems: updatedMenuItems,
            salonsmenuItems: updatedSalonsMenuItems,
            photographyStyle: updatedPhotographyStyles,
            marqueeCapacity: updatedMarqueeCapacity,
            musicDjs: updatedMusicDjs,
        }));

        const vendorEmail = localStorage.getItem('vendorEmail');
        axios
            .delete(`http://localhost:9002/vendors/deleteMenuItem`, {
                data: { email: vendorEmail, menuItemIndex: index },
            })
            .then((response) => {
                console.log(response.data);
            })
            .catch((error) => {
                console.error('Error deleting menu item:', error);
            });
    };

    const handleDeleteImage = (index, imagesArray, itemArray, imageType) => {
        const updatedImages = [...imagesArray];
        updatedImages.splice(index, 1);

        let updatedItems = Array.isArray(itemArray) ? [...itemArray] : [];

        if (updatedItems[index]) {
            updatedItems.splice(index, 1);
        }

        setVendor((prevData) => ({
            ...prevData,
            [`${imageType}Images`]: updatedImages,
            [`${imageType}`]: updatedItems,
        }));

        const vendorEmail = localStorage.getItem('vendorEmail');
        axios
            .delete(`http://localhost:9002/vendors/deleteImage`, {
                data: { email: vendorEmail, imageIndex: index, imageType },
            })
            .then((response) => {
                console.log(response.data);
            })
            .catch((error) => {
                console.error('Error deleting image:', error);
            });
    };




    useEffect(() => {
        const vendorEmail = localStorage.getItem('vendorEmail');
        console.log('Vendor Email from LocalStorage:', vendorEmail);


        if (vendorEmail) {
            axios
                .get(`http://localhost:9002/vendors?email=${vendorEmail}`)
                .then((response) => response.data)
                .then((data) => {
                    console.log('Fetched vendor data:', data);

                    const selectedVendor = data.find((vendor) => vendor.email === vendorEmail);

                    if (selectedVendor) {
                        setVendor(selectedVendor);
                    } else {
                        console.error('Vendor not found for the specified email:', vendorEmail);
                    }
                })
                .catch((error) => {
                    console.error('Error fetching vendor details:', error);
                });
        }
    }, []);


    return (
        <div>
            <nav className="navbar navbar-expand-md navbar-dark bg-black justify-content-center" >
                <div>
                    <Link to="/" style={{ padding: '7px', fontSize: '17px', textDecoration: 'none', color: 'white' }}>
                        Back
                    </Link>
                </div>
                <div className="d-flex justify-content-center align-items-center flex-grow-1">
                    <h1 className="navbar-brand display-h1 text-uppercase fw-bold mb-2" style={{ padding: '15px', fontSize: '14px' }}>
                        VENDOR DASHBOARD
                        {vendor?.brand && (
                            <div className="d-flex justify-content-center align-items-center flex-grow-1">
                                <h1 className="navbar-brand navbar-dark bg-grey display-h1 text-uppercase fw-bold mb-2" style={{ padding: '1px', fontSize: '34px', color: 'white' }}>{vendor.brand}</h1>
                            </div>
                        )}
                    </h1>
                </div>
            </nav>
            <div className="row">
                <div className="col-md-2">
                    <div className='leftborder'>
                        <nav className="nav flex-column">
                            <Link to="/orderdetail" className="nav-link2">
                                View Orders
                            </Link>
                        </nav>

                        {vendor?.service === 'Catering' && (
                            <>
                                <nav className="nav flex-column">
                                    <Link to="/addmenu" className="nav-link2">
                                        Add Menu
                                    </Link>
                                </nav>
                                <nav className="nav flex-column">
                                    <Link to="/adddeal" className="nav-link2">
                                        Add Deal
                                    </Link>
                                </nav>
                            </>
                        )}
                        {vendor?.service === 'Marquees' && (
                            <div>
                                <nav className="nav flex-column">
                                    <Link to="/addmarquee" className="nav-link2">
                                        Add Marquees
                                    </Link>
                                </nav>

                                {vendor?.service === 'Marquees' && (
                                    <div>
                                        <nav className="nav flex-column">
                                            <Link to="/addmenu" className="nav-link2">
                                                Add Menu
                                            </Link>
                                        </nav>
                                    </div>
                                )}

                                {vendor?.service === 'Marquees' && (
                                    <div>
                                        <nav className="nav flex-column">
                                            <Link to="/adddeal" className="nav-link2">
                                                Add Deal
                                            </Link>
                                        </nav>
                                    </div>
                                )}
                            </div>
                        )}

                        {vendor?.service === 'Photographers' && (
                            <><nav className="nav flex-column">
                                <Link to="/addphoto" className="nav-link2">
                                    Add Photograpghy
                                </Link>
                            </nav>
                                <nav className="nav flex-column">
                                    <Link to="/addphotopackage" className="nav-link2">
                                        Add Package
                                    </Link>
                                </nav></>
                        )}

                        {vendor?.service === 'Henna Artist' && (
                            <nav className="nav flex-column">
                                <Link to="/addhenna" className="nav-link2">
                                    Add Henna Design
                                </Link>
                            </nav>
                        )}

                        {vendor?.service === 'Salons' && (
                            <>
                                <nav className="nav flex-column">
                                    <Link to="/addsalonsmenu" className="nav-link2">
                                        Add Menu
                                    </Link>
                                </nav>
                                <nav className="nav flex-column">
                                    <Link to="/addsalonsdeal" className="nav-link2">
                                        Add Deal
                                    </Link>
                                </nav>
                            </>
                        )}

                        {vendor?.service === 'Music' && (
                            <nav className="nav flex-column">
                                <Link to="/addmusic" className="nav-link2">
                                    Add Musical Event
                                </Link>
                            </nav>
                        )}

                        {vendor?.service === 'Cakes & Sweets' && (
                            <nav className="nav flex-column">
                                <Link to="/addcake" className="nav-link2">
                                    Add Cakes
                                </Link>
                            </nav>
                        )}

                        {vendor?.service === 'Car Service' && (
                            <nav className="nav flex-column">
                                <Link to="/addcarservice" className="nav-link2">
                                    Add Car Service
                                </Link>
                            </nav>
                        )}

                        {vendor?.service === 'Car Decor' && (
                            <nav className="nav flex-column">
                                <Link to="/addcardecor" className="nav-link2">
                                    Add Car Decor
                                </Link>
                            </nav>
                        )}

                        {vendor?.service === 'Wedding Cards' && (
                            <nav className="nav flex-column">
                                <Link to="/addwedcards" className="nav-link2">
                                    Add Wedding Cards
                                </Link>
                            </nav>
                        )}

                        {vendor?.service === 'Florist' && (
                            <nav className="nav flex-column">
                                <Link to="/addflowers" className="nav-link2">
                                    Add Flowers
                                </Link>
                            </nav>
                        )}

                        {vendor?.service === 'House Clean' && (
                            <nav className="nav flex-column">
                                <Link to="/addhouseclean" className="nav-link2">
                                    Add Cleaning Service
                                </Link>
                            </nav>
                        )}
                    </div>
                </div>

                <div className="col-md-10">
                    {vendor && (
                        <div className='vendor-containerd'>
                            <div className="vendor-detailsd">
                                <div className="history-tiledd">
                                    <div className="vendor-headerd">
                                        {vendor?.name && (
                                            <p className="vendor-owned-byd">
                                                <span className="heading-button-styled">Owner:</span><span className='vendordatad'>{vendor.name}</span>
                                            </p>
                                        )}
                                    </div>
                                </div>
                                <div className="history-tile1d">
                                    <div className="vendor-contactd">
                                        <p className="vendor-emaild">
                                            <span className="heading-button-styled">Email:</span>
                                            <span className='vendordatad'>{vendor?.email}</span>
                                        </p>
                                        <p className="vendor-contact-numberd">
                                            <span className="heading-button-styled">Contact Number:</span>
                                            <span className='vendordatad'>{vendor?.contactNumber}</span>
                                        </p>
                                        <p className="vendor-addressd">
                                            <span className="heading-button-styled">Address:</span>
                                            <span className='vendordatad'>{vendor?.officeaddress}</span>
                                        </p>
                                    </div>
                                </div>
                                <div className="history-tile1d">
                                    <div className="vendor-portfoliod">
                                        <p className="vendor-introductiond">
                                            <span className="heading-button-styled">Description:</span>
                                            {vendor?.intro}
                                        </p>
                                        <p className="vendor-previous-projectsd">
                                            <span className="heading-button-styled">Previous Projects:</span>
                                            {vendor?.previousProjects}
                                        </p>
                                        <span className="heading-button-styled">Reviews for {vendor?.brand}</span>
                                        {reviews.map((review) => (
                                            <div key={review._id} className="review">
                                                <p>User: {review.userName}</p>
                                                <p>{review.reviewText}</p>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {Array.isArray(vendor.photographyStyle) && vendor.photographyStyle.length > 0 && (
                                    <div className="history-tile1d">
                                        <div className="vendor-dealsd">
                                            <h3>Selected Style:</h3>
                                            {vendor.photographyStyle.map((photograpgh, index) => (
                                                <><div key={index} className="menu-item">
                                                    <p className="menu-item-name">{photograpgh.name}</p>
                                                    <p className="menu-item-price">Price: {photograpgh.price}</p>
                                                </div><button className="delete-button" onClick={() => handleDeleteMenuItem(index)}>Delete</button></>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {Array.isArray(vendor.photographypackage) && vendor.photographypackage.length > 0 && (
                                    <div className="history-tile1d">
                                        <div className="vendor-dealsd">
                                            <h3>Packages:</h3>
                                            {vendor.photographypackage.map((photographypackage, index) => (
                                                <><div key={index} className="vendor-deal">
                                                    <label>
                                                        Package {index + 1}: {photographypackage.name} - Price: {photographypackage.price}
                                                    </label>
                                                    {Array.isArray(photographypackage.items) && photographypackage.items.length > 0 && (
                                                        <ul>
                                                            {photographypackage.items.map((item, itemIndex) => (
                                                                <li key={itemIndex} className="vendor-deal-item">
                                                                    {item.name}
                                                                </li>
                                                            ))}
                                                        </ul>
                                                    )}
                                                </div><button className="delete-button" onClick={() => handleDeleteDeal(index)}>Delete Package</button></>
                                            ))}
                                        </div>
                                    </div>
                                )}
                                {Array.isArray(vendor.musicDjs) && vendor.musicDjs.length > 0 && (
                                    <div className="history-tile1d">
                                        <div className="vendor-dealsd">
                                            <h3>Selected Style:</h3>
                                            {vendor.musicDjs.map((music, index) => (
                                                <><div key={index} className="menu-item">
                                                    <p className="menu-item-name">{music.name}</p>
                                                    <p className="menu-item-price">Price: {music.price}</p>
                                                </div><button className="delete-button" onClick={() => handleDeleteMenuItem(index)}>Delete</button></>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {Array.isArray(vendor.carDecor) && vendor.carDecor.length > 0 && (
                                    <div className="history-tile1d">
                                        <div className="vendor-dealsd">
                                            <h3>Selected decoration:</h3>
                                            {vendor.carDecor.map((decoration, index) => (
                                                <><div key={index} className="image-containers2d">
                                                    <div className="imagess2d">
                                                        {decoration.image ? (
                                                            <img
                                                                src={`http://localhost:9002/uploads/${decoration.image.filename}`}
                                                                //alt={`Cake: ${cake.name}`}
                                                                className="mediasd" />
                                                        ) : (
                                                            <p>No Image Available</p>
                                                        )}
                                                    </div>
                                                    <div className='history-tile2d'>
                                                        <p className="vendor-starting-price">
                                                            <h6 style={{ paddingLeft: '10px' }}> {decoration.price} Rs</h6>
                                                        </p>
                                                    </div>
                                                </div><button className="delete-button" onClick={() => handleDeleteImage(index, vendor.carDecorImages, vendor.carDecor, 'carDecor')}>Delete Image</button></>
                                            ))}

                                        </div>
                                    </div>
                                )}

                                {Array.isArray(vendor.hennaArtist) && vendor.hennaArtist.length > 0 && (
                                    <div className="history-tile1d">
                                        <div className="vendor-dealsd">
                                            <h3>Selected decoration:</h3>
                                            {vendor.hennaArtist.map((hennaArtist, index) => (
                                                <><div key={index} className="image-containers2d">
                                                    <div className="imagess2d">
                                                        {hennaArtist.image ? (
                                                            <img
                                                                src={`http://localhost:9002/uploads/${hennaArtist.image.filename}`}
                                                                //alt={`Cake: ${cake.name}`}
                                                                className="mediasd" />
                                                        ) : (
                                                            <p>No Image Available</p>
                                                        )}
                                                    </div>
                                                    <div className='history-tile2d'>
                                                        <p className="vendor-starting-price">
                                                            <h6 style={{ paddingLeft: '10px' }}> {hennaArtist.price} Rs</h6>
                                                        </p>
                                                    </div>
                                                </div><button className="delete-button" onClick={() => handleDeleteImage(index, vendor.hennaArtistImages, vendor.hennaArtist, 'hennaArtist')}>Delete Image</button></>
                                            ))}

                                        </div>
                                    </div>
                                )}

                                {Array.isArray(vendor.marqueeCapacity) && vendor.marqueeCapacity.length > 0 && (
                                    <div className="history-tile1d">
                                        <div className="vendor-dealsd">
                                            <h3>Marquee:</h3>
                                            {vendor.marqueeCapacity.map((marquee, index) => (
                                                <><div key={index} className="menu-item">
                                                    <p className="menu-item-name">{marquee.name}</p>
                                                    <p className="menu-item-price">Price: {marquee.price}</p>
                                                </div><button className="delete-button" onClick={() => handleDeleteMenuItem(index)}>Delete Capacity</button></>
                                            ))}

                                        </div>
                                    </div>
                                )}
                                {Array.isArray(vendor.marqueeDecorImages) && vendor.marqueeDecorImages.length > 0 && (
                                    <div className="history-tile1d">
                                        <div className="vendor-dealsd">
                                            <h3>Decoration:</h3>
                                            {vendor.marqueeDecorImages.map((image, index) => (
                                                <div key={index} className="image-containers2d">
                                                    <div className="imagess2d" htmlFor={`image${index}`}>
                                                        <img
                                                            src={`http://localhost:9002/uploads/${image.filename}`}
                                                            alt={`Marquee Decor Image ${index + 1}`}
                                                            className="mediasd"
                                                        />
                                                    </div>
                                                    <button className="delete-button" onClick={() => handleDeleteImage(index, vendor.marqueeDecorImages, vendor.marqueeDecor, 'marqueeDecor')}>
                                                        Delete Image
                                                    </button>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {Array.isArray(vendor.cakesnSweets) && vendor.cakesnSweets.length > 0 && (
                                    <div className="history-tile1d">
                                        <div className="vendor-dealsd">
                                            <h3>Selected Cake:</h3>
                                            {vendor.cakesnSweets.map((cake, index) => (
                                                <><div key={index} className="image-containers2d">
                                                    <div className="imagess2d">
                                                        {cake.image ? (
                                                            <img
                                                                src={`http://localhost:9002/uploads/${cake.image.filename}`}
                                                                alt={`Cake: ${cake.name}`}
                                                                className="mediasd" />
                                                        ) : (
                                                            <p>No Image Available</p>
                                                        )}
                                                    </div><div className='history-tile2d'>
                                                        <p className="vendor-starting-price">
                                                            <h6 style={{ paddingLeft: '10px' }}>{cake.name}</h6>
                                                            <h6 style={{ paddingLeft: '10px' }}> {cake.price} Rs</h6>
                                                        </p>
                                                    </div>
                                                </div><button className="delete-button" onClick={() => handleDeleteImage(index, vendor.cakesnSweetsImages, vendor.cakesnSweets, 'cakesnSweets')}>Delete Image</button></>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {Array.isArray(vendor.salonsdeals) && vendor.salonsdeals.length > 0 && (
                                    <div className="history-tile1d">
                                        <div className="vendor-dealsd">
                                            <p className="vendor-deals-titled">
                                                <span className="heading-button-styled">Deals:</span>
                                            </p>
                                            {vendor.salonsdeals.map((Salonsdeal, index) => (
                                                <><div key={index} className="vendor-deal">
                                                    <label>
                                                        Deal {index + 1}: {Salonsdeal.name} - Price: {Salonsdeal.price}
                                                    </label>
                                                    {Array.isArray(Salonsdeal.items) && Salonsdeal.items.length > 0 && (
                                                        <ul>
                                                            {Salonsdeal.items.map((item, itemIndex) => (
                                                                <li key={itemIndex} className="vendor-deal-item">
                                                                    {item.name}
                                                                </li>
                                                            ))}
                                                        </ul>
                                                    )}
                                                </div><button className="delete-button" onClick={() => handleDeleteDeal(index)}>Delete Deal</button></>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {Array.isArray(vendor.salonsmenuItems) && vendor.salonsmenuItems.length > 0 && (
                                    <div className="history-tile1d">
                                        <div className="vendor-menu">
                                            <p className="vendor-menu-title">
                                                <span className="heading-button-style">Menu:</span>
                                            </p>
                                            <ul>
                                                {vendor.salonsmenuItems.map((salonsmenuItem, index) => (
                                                    <><div key={index} className="menu-item">
                                                        <p className="menu-item-name">{salonsmenuItem.name}</p>
                                                        <p className="menu-item-price">Price: {salonsmenuItem.price}</p>
                                                    </div><button className="delete-button" onClick={() => handleDeleteMenuItem(index)}>Delete Menu Item</button></>
                                                ))}
                                            </ul>
                                        </div>
                                    </div>
                                )}

                                {Array.isArray(vendor.weddingCards) && vendor.weddingCards.length > 0 && (
                                    <div className="history-tile1d">
                                        <div className="vendor-deals">
                                            <h3>Selected Card:</h3>
                                            {vendor.weddingCards.map((card, index) => (
                                                <><div key={index} className="image-containers2d">
                                                    <div className="imagess2d">
                                                        {card.image ? (
                                                            <img
                                                                src={`http://localhost:9002/uploads/${card.image.filename}`}
                                                                alt={`Card: ${card.name}`}
                                                                className="mediasd" />
                                                        ) : (
                                                            <p>No Image Available</p>
                                                        )}
                                                    </div>
                                                    <div className='history-tile2d'>
                                                        <p className="vendor-starting-price">
                                                            <h6 style={{ paddingLeft: '10px' }}>{card.name}</h6>
                                                            <h6 style={{ paddingLeft: '10px' }}> {card.price} Rs</h6>
                                                        </p>
                                                    </div>
                                                </div><button className="delete-button" onClick={() => handleDeleteImage(index, vendor.weddingCardsImages, vendor.weddingCards, 'weddingCards')}>Delete Image</button></>

                                            ))}
                                        </div>
                                    </div>
                                )}


                                {Array.isArray(vendor.carService) && vendor.carService.length > 0 && (
                                    <div className="history-tile1d">
                                        <div className="vendor-deals">
                                            {vendor.carService.map((carservice, index) => (
                                                <><div key={index} className='image-containers2d'>
                                                    <div className='imagess2d'>
                                                        {carservice.image ? (
                                                            <img
                                                                src={`http://localhost:9002/uploads/${carservice.image.filename}`}
                                                                alt={`Cake: ${carservice.name}`}
                                                                className="mediasd" />
                                                        ) : (
                                                            <p>No Image Available</p>
                                                        )}
                                                    </div>
                                                    <div className='history-tile2d'>
                                                        <p className="vendor-starting-priced">
                                                            <h6 style={{ paddingLeft: '10px' }}>{carservice.name}</h6>
                                                            <h6 style={{ paddingLeft: '10px' }}> {carservice.price} Rs</h6>
                                                        </p>
                                                    </div>
                                                </div><button className="delete-button" onClick={() => handleDeleteImage(index, vendor.carServiceImages, vendor.carService, 'carService')}>Delete Image</button></>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {Array.isArray(vendor.florist) && vendor.florist.length > 0 && (
                                    <div className="history-tile1d">
                                        <div className="vendor-deals">
                                            <h3>Selected Florist:</h3>
                                            {vendor.florist.map((florist, index) => (
                                                <><div key={index} className="image-containers2d">
                                                    <div className="imagess2d">
                                                        {florist.image ? (
                                                            <img
                                                                src={`http://localhost:9002/uploads/${florist.image.filename}`}
                                                                alt={`Cake: ${florist.name}`}
                                                                className="mediasd" />
                                                        ) : (
                                                            <p>No Image Available</p>
                                                        )}
                                                    </div>
                                                    <div className='history-tile2d'>
                                                        <p className="vendor-starting-priced">
                                                            <h6 style={{ paddingLeft: '10px' }}>{florist.name}</h6>
                                                            <h6 style={{ paddingLeft: '10px' }}> {florist.price} Rs</h6>
                                                        </p>
                                                    </div>
                                                </div><button className="delete-button" onClick={() => handleDeleteImage(index, vendor.floristImages, vendor.florist, 'florist')}>Delete Image</button></>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {Array.isArray(vendor.houseClean) && vendor.houseClean.length > 0 && (
                                    <div className="history-tile1d">
                                        <div className="vendor-deals">
                                            <h3>Selected Service:</h3>
                                            {vendor.houseClean.map((houseClean, index) => (
                                                <><div key={index} className="image-containers2d">
                                                    <div className="imagess2d">
                                                        {houseClean.image ? (
                                                            <img
                                                                src={`http://localhost:9002/uploads/${houseClean.image.filename}`}
                                                                alt={`Clean: ${houseClean.name}`}
                                                                className="mediasd" />
                                                        ) : (
                                                            <p>No Image Available</p>
                                                        )}
                                                    </div>
                                                    <div className='history-tile2d'>
                                                        <p className="vendor-starting-priced">
                                                            <h6 style={{ paddingLeft: '10px' }}>{houseClean.name}</h6> <h6 style={{ paddingLeft: '10px' }}> {houseClean.price} Rs</h6>
                                                        </p>
                                                    </div>
                                                </div><button className="delete-button" onClick={() => handleDeleteImage(index, vendor.houseCleanImages, vendor.houseClean, 'houseClean')}>Delete Image</button></>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {Array.isArray(vendor.deals) && vendor.deals.length > 0 && (
                                    <div className="history-tile1d">
                                        <div className="vendor-deals">
                                            <p className="vendor-deals-title">
                                                <span className="heading-button-styled">Deals:</span>
                                            </p>
                                            {vendor.deals.map((deal, index) => (
                                                <><div key={index} className="vendor-deal">
                                                    <label>
                                                        Deal {index + 1}: {deal.name} - Price: {deal.price}
                                                    </label>
                                                    {Array.isArray(deal.items) && deal.items.length > 0 && (
                                                        <ul>
                                                            {deal.items.map((item, itemIndex) => (
                                                                <li key={itemIndex} className="vendor-deal-item">
                                                                    {item.name}
                                                                </li>
                                                            ))}
                                                        </ul>
                                                    )}
                                                </div><button className="delete-button" onClick={() => handleDeleteDeal(index)}>Delete Deal</button></>
                                            ))}
                                        </div>
                                    </div>
                                )}


                                {Array.isArray(vendor.menuItems) && vendor.menuItems.length > 0 && (
                                    <div className="history-tile1d">
                                        <div className="vendor-menu">
                                            <p className="vendor-menu-title">
                                                <span className="heading-button-styled">Menu:</span>
                                            </p>
                                            <ul>
                                                {vendor.menuItems.map((menuItem, index) => (
                                                    <><div key={index} className="menu-item">
                                                        <p className="menu-item-name">{menuItem.name}</p>
                                                        <p className="menu-item-price">Price: {menuItem.price}</p>
                                                    </div><button className="delete-button" onClick={() => handleDeleteMenuItem(index)}>Delete Menu Item</button></>
                                                ))}
                                            </ul>
                                        </div>
                                    </div>
                                )}

                            </div>
                            <div className="image-containersd">
                                <div className="imagessd">
                                    {vendor.image ? (
                                        <img
                                            src={`http://localhost:9002/uploads/${vendor.image.filename}`}
                                            alt="images"
                                            className="mediasd"
                                        />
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
                    )}

                </div>
            </div>

        </div>
    );
}

export default VendorDashboard;
import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import { Link, useParams, useNavigate } from 'react-router-dom';
import './login.css';
import myImage3 from 'D:/fyp/src/images/login2.jpg';
import { useLocation } from 'react-router-dom';

const Order = () => {
    const location = useLocation();
    const { state } = location;
    const [vendor, setVendor] = useState(null);
    const [orderData, setOrderData] = useState({
        name: "",
        contactNumber: "",
    });


    const [userAuthenticated, setUserAuthenticated] = useState(false);
    const [selectedMenuItems, setSelectedMenuItems] = useState([]);
    const [isOrderFormOpen, setOrderFormOpen] = useState(false);
    const navigate = useNavigate();

    const checkUserAuthentication = () => {
        return !!localStorage.getItem('jwtToken');
    };


    const handlePlaceOrder = useCallback(() => {
        const userEmail = localStorage.getItem('userEmail');
        const isAuthenticated = checkUserAuthentication();
        setUserAuthenticated(isAuthenticated);

        const selectedMenuItems = [];
        const selectedSalonsMenuItems = [];
        const selectedCar = [];
        const selectedFlorist = [];
        const selectedHouseClean = [];
        const selectedDecoration = [];
        const selectedCake = [];
        const selectedCard = [];
        const selectedDeal = [];
        const selectedDealItems = [];
        const selectedSalonsDeal = [];
        const selectedSalonsDealItems = [];
        const selectedMarquee = [];
        const selectedImage = [];
        const selectedHenna = [];
        const selectedPhotography = [];
        const selectedMusic = [];

        
        if (isAuthenticated) {
            //const deliveryDate = prompt('Enter delivery date (YYYY-MM-DD):');
           // const deliveryTime = prompt('Enter delivery time:');
           // const deliveryAddress = prompt('Enter delivery address:');

            // Assuming you want to create an array of selected menu items with name and price
            const selectedMenuItemsData = selectedMenuItems.map(index => {
                const selectedItem = state.menuItems[index];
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

            console.log("Vendor:", state.vendorService);
            console.log("selectedMenuItems:", selectedMenuItems);

            axios
                .post(
                    'http://localhost:9003/orderss',
                    {
                        vendorService: state.vendorService,
                        email: state.email,
                        userEmail: userEmail,
                        brand: state.brand,
                        name: orderData.name,
                        contactNumber: orderData.contactNumber,
                        ...(orderData.quantity && { quantity: orderData.quantity }),
                        selectedMenuItems: selectedMenuItemsData,
                        selectedCar: {
                            name: selectedCar ? selectedCar.name : '',
                            price: selectedCar ? selectedCar.price : '',
                            image: {
                                data: selectedCar && selectedCar.image ? selectedCar.image.data : '', // Check if selectedCar and selectedCar.image are truthy
                                contentType: selectedCar && selectedCar.image ? selectedCar.image.contentType : '',
                                filename: selectedCar && selectedCar.image ? selectedCar.image.filename : '',
                            }
                        },
                        selectedFlorist: {
                            name: selectedFlorist ? selectedFlorist.name : '',
                            price: selectedFlorist ? selectedFlorist.price : '',
                            image: {
                                data: selectedFlorist && selectedFlorist.image ? selectedFlorist.image.data : '', // Check if selectedCar and selectedCar.image are truthy
                                contentType: selectedFlorist && selectedFlorist.image ? selectedFlorist.image.contentType : '',
                                filename: selectedFlorist && selectedFlorist.image ? selectedFlorist.image.filename : '',
                            }
                        },
                        selectedHouseClean: {
                            name: selectedHouseClean ? selectedHouseClean.name : '',
                            price: selectedHouseClean ? selectedHouseClean.price : '',
                            image: {
                                data: selectedHouseClean && selectedHouseClean.image ? selectedHouseClean.image.data : '', // Check if selectedCar and selectedCar.image are truthy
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
                            data: selectedImage ? selectedImage.data : '', // Assuming selectedImage is an object with a data property
                            contentType: selectedImage ? selectedImage.contentType : '',
                            filename: selectedImage ? selectedImage.filename : '',
                        },
                        selectedHenna: {
                            data: selectedHenna ? selectedHenna.data : '', // Assuming selectedImage is an object with a data property
                            contentType: selectedHenna ? selectedHenna.contentType : '',
                            filename: selectedHenna ? selectedHenna.filename : '',
                        },
                        selectedPhotography: {
                            name: selectedPhotography ? selectedPhotography.name : '',
                            price: selectedPhotography ? selectedPhotography.price : '',
                        },
                        selectedMusic: {
                            name: selectedMusic ? selectedMusic.name : '',
                            price: selectedMusic ? selectedMusic.price : '',
                        },
                        //deliveryDate,
                        //deliveryTime,
                        //deliveryAddress,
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
                })
                .catch((error) => {
                    console.error('Error creating order:', error);
                    if (error.response) {
                        if (error.response.status === 400) {
                            alert('Vendor not found. Please try again.');
                        } else {
                            alert('Error creating the order. Please try again.');
                        }
                    } else {
                        alert('Error creating the order. Please try again.');
                    }
                });
        } else {
            localStorage.setItem('intendedOrder', JSON.stringify(orderData));
            navigate('/login');
        }
    }, [checkUserAuthentication, orderData, navigate, userAuthenticated, vendor]);

    useEffect(() => {
        if (state.selectedMenuItems) {
            setSelectedMenuItems(state.selectedMenuItems);
        }
    }, [state.selectedMenuItems]);



    return (
        <div className="login-container">
            <div className="row">
                <div className="col-md-5">
                    <img src={myImage3} alt="Login" style={{ maxWidth: '100%', height: '100%' }} />
                </div>

                <div className="col-md-7">
                    <h2>Your Order Details</h2>
                    <input
                        type="text"
                        className="form-control"
                        placeholder="Your Name"
                        value={orderData.name}
                        onChange={(e) => setOrderData({ ...orderData, name: e.target.value })}
                    />
                    <input
                        type="text"
                        className="form-control"
                        placeholder="Contact Number"
                        value={orderData.contactNumber}
                        onChange={(e) =>
                            setOrderData({ ...orderData, contactNumber: e.target.value })
                        }
                    />
                    <p>Email: {state.email}</p>
                    <p>Brand: {state.brand}</p>
                    <p>Service: {state.vendorService}</p>

                    <><p>Selected Menu or Deal:</p><div>
                        {state.selectedMenuItems.map((item, index) => (
                            <div key={index}>
                                <p>Name: {item.name}</p>
                                <p>Price: {item.price}</p>
                            </div>
                        ))}

                    </div></>

                    <button onClick={handlePlaceOrder} className="place-orderbutton">
                        Confirm Order
                    </button>

                </div>

            </div>
        </div>
    );
}
export default Order;

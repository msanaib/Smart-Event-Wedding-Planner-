import React from 'react';
import { useState, useEffect, useCallback } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

const DealsMenuSection = () => {
    const { id } = useParams();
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
    });
    const [selectedDeal, setSelectedDeal] = useState(null);
    const [selectedDealItems, setSelectedDealItems] = useState([]);
    // State for selected deals and menu items
    const [selectedDeals, setSelectedDeals] = useState([]);
    const [selectedMenuItems, setSelectedMenuItems] = useState([]);

    // Function to handle the selection of a deal
    const handleDealSelection = (index) => {
        const selectedDeal = vendor.deals[index];
        setSelectedDeals([...selectedDeals, selectedDeal]);
    };

    // Function to handle the selection of a menu item
    const handleMenuItemSelection = (index) => {
        const selectedMenuItem = vendor.menuItems[index];
        setSelectedMenuItems([...selectedMenuItems, selectedMenuItem]);
    };

    // Function to place an order
    const handleOrderClick = (e) => {
        e.preventDefault();
        if (userAuthenticated) {
            setOrderFormOpen(true);
        } else {
            localStorage.setItem('intendedOrder', JSON.stringify(orderData));
            navigate('/login');
        }
    };


    const [userAuthenticated, setUserAuthenticated] = useState(false);
    const [isOrderFormOpen, setOrderFormOpen] = useState(false);
    const navigate = useNavigate();

    const checkUserAuthentication = () => {
        return !!localStorage.getItem('jwtToken');
    };

    const handlePlaceOrder = useCallback(() => {
        const userEmail = localStorage.getItem('userEmail');
        if (userAuthenticated) {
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
                        selectedDeal: {
                            name: selectedDeal.name,
                            price: selectedDeal.price,
                            items: selectedDealItems.map((item) => ({ name: item.name })),
                        },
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
                        }, // Clear the selected menu or deal
                    });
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
    }, [userAuthenticated, vendor, orderData, setOrderData, navigate]);



    if (!vendor) {
        return <div>Loading...</div>;
    }

    return (
        <div>
            {/* Display deals section */}
            {Array.isArray(vendor.deals) && vendor.deals.length > 0 && (
                <div>
                    <h3>Deals:</h3>
                    {vendor.deals.map((deal, index) => (
                        <div key={index}>
                            <input
                                type="radio"
                                name="selectedDeal"
                                value={index}
                                onChange={() => handleDealSelection(index)}
                            />
                            <label>
                                Deal {index + 1}: {deal.name} - Price: {deal.price}
                            </label>
                        </div>
                    ))}
                </div>
            )}

            {/* Display menu section */}
            {Array.isArray(vendor.menuItems) && vendor.menuItems.length > 0 && (
                <div>
                    <h3>Menu:</h3>
                    {vendor.menuItems.map((menuItem, index) => (
                        <div key={index}>
                            <input
                                type="checkbox"
                                name={`selectedMenuItem_${index}`}
                                value={index}
                                onChange={() => handleMenuItemSelection(index)}
                            />
                            <label>
                                {menuItem.name} - Price: {menuItem.price}
                            </label>
                        </div>
                    ))}
                </div>
            )}
            <div className="center-container">
                <button onClick={handleOrderClick} className="place-orderbutton">Place Order</button>
            </div>

            {/* Place order button */}
            <button onClick={handlePlaceOrder}>Place Order</button>
        </div>
    );
};

export default DealsMenuSection;

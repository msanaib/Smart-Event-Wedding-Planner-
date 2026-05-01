import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { useParams } from 'react-router-dom';
import './dashboarduv.css';

function UserDashboard() {
    const [orders, setOrders] = useState([]);
    const { userId } = useParams();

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

    return (
        <div>
            <nav className="navbar navbar-expand-md navbar-dark bg-black justify-content-center">
                <div>
                    <Link to="/" style={{ padding: '7px', fontSize: '17px', textDecoration: 'none', color: 'white' }}>
                        Back
                    </Link>
                </div>
                <div className="d-flex justify-content-center align-items-center flex-grow-1">
                    <h1 className="navbar-brand display-h1 text-uppercase fw-bold mb-2" style={{ padding: '15px', fontSize: '34px' }}>
                        USER DASHBOARD
                    </h1>
                </div>
            </nav>

            {orders && orders.length > 0 ? (
                orders.map((order) => (
                    <div key={order._id}>
                        <div className="history-tile3">
                            <h2 className="navbar-brand display-h1 text-uppercase fw-bold mb-2" style={{ paddingLeft:'270px',padding: '15px', fontSize: '27px' }}  >Order Details</h2>
                            <p>Order Status:  <span style={{ fontWeight: 'bold' }}>{order.status === 'accepted' ? 'Order Accepted' : order.status === 'cancelled' ? 'Order Cancelled Already Booked !!!!' : 'Pending'}</span></p>
                            <p>User Name: <span style={{ fontWeight: 'bold' }}>{order.name}</span></p>
                            <p>Contact Number:  <span style={{ fontWeight: 'bold' }}>{order.contactNumber}</span></p>
                            <p>Vendor Service:  <span style={{ fontWeight: 'bold' }}>{order.vendorService}</span></p>
                            <p>Brand:  <span style={{ fontWeight: 'bold' }}>{order.brand}</span></p>

                            {order.vendorService === 'Cakes & Sweets' && (
                                <><p>Selected Cake: <span style={{ fontWeight: 'bold' }}>{order.selectedCake ? order.selectedCake.name : ''} - Price: {order.selectedCake ? order.selectedCake.price : ''}</span></p>
                                    <p>Delivery Date: <span style={{ fontWeight: 'bold' }}>{order.deliveryDate}</span></p><p>Delivery Time: <span style={{ fontWeight: 'bold' }}>{order.deliveryTime}</span></p>
                                    <p>Delivery Address: <span style={{ fontWeight: 'bold' }}>{order.deliveryAddress}</span></p>
                                    {order.selectedCake && (
                                        <div>
                                            <h3>Selected Image:</h3>
                                            <div className="imagess2d" style={{ marginLeft: '200px' }}>
                                                <img
                                                    src={`http://localhost:9002/uploads/${order.selectedCake.image.filename}`}
                                                    alt="Selected Image"
                                                    className="mediasd"
                                                />
                                            </div>
                                        </div>
                                    )}
                                </>
                            )}

                            {order.vendorService === 'Car Service' && (
                                <><p>Selected car:<span style={{ fontWeight: 'bold' }}> {order.selectedCar ? order.selectedCar.name : ''} - Price: {order.selectedCar ? order.selectedCar.price : ''}</span></p>
                                    <p>Delivery Date: <span style={{ fontWeight: 'bold' }}>{order.deliveryDate}</span></p><p>Delivery Time: <span style={{ fontWeight: 'bold' }}>{order.deliveryTime}</span></p>
                                    <p>Delivery Address: <span style={{ fontWeight: 'bold' }}>{order.deliveryAddress}</span></p>
                                    {order.selectedCar && (
                                        <div>
                                            <h3>Selected Image:</h3>
                                            <div className="imagess2d" style={{ marginLeft: '200px' }}>
                                                <img
                                                    src={`http://localhost:9002/uploads/${order.selectedCar.image.filename}`}
                                                    alt="Selected Image"
                                                    className="mediasd"
                                                />
                                            </div>
                                        </div>
                                    )}
                                </>
                            )}



                            {order.vendorService === 'Car Decor' && (
                                <><p>Selected Design:  Price: <span style={{ fontWeight: 'bold' }}>{order.selectedDecoration ? order.selectedDecoration.price : ''}</span></p>
                                    <p>Delivery Date: <span style={{ fontWeight: 'bold' }}>{order.deliveryDate}</span></p><p>Delivery Time: <span style={{ fontWeight: 'bold' }}>{order.deliveryTime}</span></p>
                                    <p>Delivery Address: <span style={{ fontWeight: 'bold' }}>{order.deliveryAddress}</span></p>
                                    {order.selectedDecoration && (
                                        <div>
                                            <h3>Selected Image:</h3>
                                            <div className="imagess2d" style={{ marginLeft: '200px' }}>
                                                <img
                                                    src={`http://localhost:9002/uploads/${order.selectedDecoration.image.filename}`}
                                                    alt="Selected Image"
                                                    className="mediasd"
                                                />
                                            </div>
                                        </div>
                                    )}
                                </>
                            )}

                            {order.vendorService === 'Marquees' && (
                                <><p>Selected Marquee: <span style={{ fontWeight: 'bold' }}>{order.selectedMarquee ? order.selectedMarquee.name : ''} - Price: {order.selectedMarquee ? order.selectedMarquee.price : ''}</span></p>
                                    <p>Delivery Date: <span style={{ fontWeight: 'bold' }}>{order.deliveryDate}</span></p><p>Delivery Time: <span style={{ fontWeight: 'bold' }}>{order.deliveryTime}</span></p>
                                    <p>Delivery Address: <span style={{ fontWeight: 'bold' }}>{order.deliveryAddress}</span></p>
                                    {order.selectedImage && (
                                        <div>
                                            <h3>Selected Image:</h3>
                                            <div className="imagess2d" style={{ marginLeft: '200px' }}>
                                                <img
                                                    src={`http://localhost:9002/uploads/${order.selectedImage.filename}`}
                                                    alt="Selected Image"
                                                    className="mediasd"
                                                />
                                            </div>
                                        </div>
                                    )}</>
                            )}

                            {order.vendorService === 'Wedding Cards' && (
                                <><p>Selected Card: <span style={{ fontWeight: 'bold' }}>{order.selectedCard ? order.selectedCard.name : ''} - Price: {order.selectedCard ? order.selectedCard.price : ''}</span></p>
                                    <p>Delivery Date: <span style={{ fontWeight: 'bold' }}>{order.deliveryDate}</span></p><p>Delivery Time: <span style={{ fontWeight: 'bold' }}>{order.deliveryTime}</span></p>
                                    <p>Delivery Address: <span style={{ fontWeight: 'bold' }}>{order.deliveryAddress}</span></p>
                                    {order.selectedCard && (
                                        <div>
                                            <h3>Selected Image:</h3>
                                            <div className="imagess2d" style={{ marginLeft: '200px' }}>
                                                <img
                                                    src={`http://localhost:9002/uploads/${order.selectedCard.image.filename}`}
                                                    alt="Selected Image"
                                                    className="mediasd"
                                                />
                                            </div>
                                        </div>
                                    )}</>
                            )}

                            {order.vendorService === 'Henna Artist' && (
                                <><p>Selected Design:  Price: <span style={{ fontWeight: 'bold' }}>{order.selectedHenna ? order.selectedHenna.price : ''}</span></p>
                                    <p>Delivery Date: <span style={{ fontWeight: 'bold' }}>{order.deliveryDate}</span></p><p>Delivery Time: <span style={{ fontWeight: 'bold' }}>{order.deliveryTime}</span></p>
                                    <p>Delivery Address: <span style={{ fontWeight: 'bold' }}>{order.deliveryAddress}</span></p>
                                    {order.selectedHenna && (
                                        <div>
                                            <h3>Selected Image:</h3>
                                            <div className="imagess2d" style={{ marginLeft: '200px' }}>
                                                <img
                                                    src={`http://localhost:9002/uploads/${order.selectedHenna.image.filename}`}
                                                    alt="Selected Image"
                                                    className="mediasd"
                                                />
                                            </div>
                                        </div>
                                    )}
                                </>
                            )}
                            {order.vendorService === 'Catering' && (
                                <><p>Selected Deal: <span style={{ fontWeight: 'bold' }}>{order.selectedDeal ? order.selectedDeal.name : ''} -
                                    Price: {order.selectedDeal ? order.selectedDeal.price : ''}</span></p>
                                    <p>Delivery Date: <span style={{ fontWeight: 'bold' }}>{order.deliveryDate}</span></p><p>Delivery Time: <span style={{ fontWeight: 'bold' }}>{order.deliveryTime}</span></p>
                                    <p>Delivery Address: <span style={{ fontWeight: 'bold' }}>{order.deliveryAddress}</span></p>
                                    <p>Selected Menu Items:</p>
                                    <ul>
                                        {order.selectedMenuItems.map((menuItem, index) => (
                                            <div key={index}>
                                                <p>{menuItem.name} - Price: {menuItem.price}</p>
                                            </div>
                                        ))}
                                    </ul>
                                </>
                            )}

                            {order.vendorService === 'Music' && (
                                <><p>Selected Deal: <span style={{ fontWeight: 'bold' }}>{order.selectedMusic ? order.selectedMusic.name : ''} -
                                    Price: {order.selectedMusic ? order.selectedMusic.price : ''}</span></p>
                                    <p>Delivery Date: <span style={{ fontWeight: 'bold' }}>{order.deliveryDate}</span></p><p>Delivery Time: <span style={{ fontWeight: 'bold' }}>{order.deliveryTime}</span></p>
                                    <p>Delivery Address: <span style={{ fontWeight: 'bold' }}>{order.deliveryAddress}</span></p></>
                            )}

                            {order.vendorService === 'Photographers' && (
                                <><p>Selected Package: <span style={{ fontWeight: 'bold' }}>{order.selectedPhotographyPackage ? order.selectedPhotographyPackage.name : ''} -
                                    Price: {order.selectedPhotographyPackage ? order.selectedPhotographyPackage.price : ''}</span></p>

                                    <p>Selected Style: {order.selectedPhotography ? order.selectedPhotography.name : ''} -
                                        Price: {order.selectedPhotography ? order.selectedPhotography.price : ''}</p>
                                    <p>Delivery Date: <span style={{ fontWeight: 'bold' }}>{order.deliveryDate}</span></p><p>Delivery Time: <span style={{ fontWeight: 'bold' }}>{order.deliveryTime}</span></p>
                                    <p>Delivery Address: <span style={{ fontWeight: 'bold' }}>{order.deliveryAddress}</span></p></>
                            )}

                            {order.vendorService === 'Salons' && (
                                <><p>Selected Deal: <span style={{ fontWeight: 'bold' }}>{order.selectedSalonsDeal ? order.selectedSalonsDeal.name : ''}
                                    - Price: {order.selectedSalonsDeal ? order.selectedSalonsDeal.price : ''}</span></p>
                                    <p>Delivery Date: <span style={{ fontWeight: 'bold' }}>{order.deliveryDate}</span></p><p>Delivery Time: <span style={{ fontWeight: 'bold' }}>{order.deliveryTime}</span></p>
                                    <p>Delivery Address: <span style={{ fontWeight: 'bold' }}>{order.deliveryAddress}</span></p>
                                    <ul>
                                        {order.selectedSalonsMenuItems.map((menuItem, index) => (
                                            <li key={index}>
                                                <p>{menuItem.name} - Price: {menuItem.price}</p>
                                            </li>
                                        ))}
                                    </ul>
                                </>
                            )}

                            {order.vendorService === 'Florist' && (
                                <><p>Selected Flower: <span style={{ fontWeight: 'bold' }}>{order.selectedFlorist ? order.selectedFlorist.name : ''} - Price: {order.selectedFlorist ? order.selectedFlorist.price : ''}</span></p>
                                    <p>Delivery Date: <span style={{ fontWeight: 'bold' }}>{order.deliveryDate}</span></p><p>Delivery Time: <span style={{ fontWeight: 'bold' }}>{order.deliveryTime}</span></p>
                                    <p>Delivery Address: <span style={{ fontWeight: 'bold' }}>{order.deliveryAddress}</span></p>
                                    {order.selectedFlorist && (
                                        <div>
                                            <h3>Selected Image:</h3>
                                            <div className="imagess2d" style={{ marginLeft: '200px' }}>
                                                <img
                                                    src={`http://localhost:9002/uploads/${order.selectedFlorist.image.filename}`}
                                                    alt="Selected Image"
                                                    className="mediasd"
                                                />
                                            </div>
                                        </div>
                                    )}
                                </>
                            )}

                            {order.vendorService === 'House Clean' && (
                                <><p>Selected Service: <span style={{ fontWeight: 'bold' }}>{order.selectedHouseClean ? order.selectedHouseClean.name : ''} - Price: {order.selectedHouseClean ? order.selectedHouseClean.price : ''}</span></p>
                                    <p>Delivery Date: <span style={{ fontWeight: 'bold' }}>{order.deliveryDate}</span></p><p>Delivery Time: <span style={{ fontWeight: 'bold' }}>{order.deliveryTime}</span></p>
                                    <p>Delivery Address: <span style={{ fontWeight: 'bold' }}>{order.deliveryAddress}</span></p>
                                    {order.selectedHouseClean && (
                                        <div>
                                            <h3>Selected Image:</h3>
                                            <div className="imagess2d" style={{ marginLeft: '200px' }}>
                                                <img
                                                    src={`http://localhost:9002/uploads/${order.selectedHouseClean.image.filename}`}
                                                    alt="Selected Image"
                                                    className="mediasd"
                                                />
                                            </div>
                                        </div>
                                    )}
                                </>
                            )}
                        </div>
                    </div>
                ))
            ) : (
                <p>No orders available.</p>
            )}
        </div>
    )
}

export default UserDashboard;

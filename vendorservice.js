import axios from 'axios';
import React, { useState, useEffect } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEnvelope, faMapMarker, faPhone } from '@fortawesome/free-solid-svg-icons';
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons';
import './catering.css';
import { Link } from 'react-router-dom';
import { MDBCol } from 'mdb-react-ui-kit';
import StarRating from './starrating'; // Make sure to provide the correct path to your StarRating component


function VendorService({ service }) {
    const [vendors, setVendors] = useState([]);
    const [selectedVendor, setSelectedVendor] = useState(null);

    const calculateAverageRating = (ratings) => {
        if (ratings.length === 0) {
          return 0; // Return 0 if no ratings are available
        }
      
        const total = ratings.reduce((sum, rating) => sum + rating.rating, 0);
        return total / ratings.length;
      };
      
    useEffect(() => {
        axios
            .get(`http://localhost:9002/vendors`)
            .then((response) => {
                const cateringVendors = response.data.filter((vendor) => vendor.service === service);
                setVendors(cateringVendors);
            })
            .catch((error) => console.error('Error fetching vendors:', error));
    }, [service]);

    return (
        <>
            <div className="col md-12">
                <MDBCol md="12" lg="12" xl="12">
                    <nav style={{backgroundColor: '#102C35'}} className=" black-bg navbar navbar-expand-md justify-content-center ">
                        <div>
                            <Link to="/" style={{ padding: '7px', fontSize: '17px', textDecoration: 'none', color: 'white' }}>
                                Home
                            </Link>
                        </div>

                        <div className="d-flex justify-content-center align-items-center flex-grow-1">
                            <h1 className="navbar-brand display-h1 text-uppercase fw-bold mb-2" style={{ padding: '15px', fontSize: '34px',color: 'white' }}>
                                {selectedVendor ? selectedVendor.brand : service}
                            </h1>
                        </div>

                        <Link to="/registervendor" style={{ padding: '7px', fontSize: '17px', textDecoration: 'none', color: 'white' }}>
                            Register
                        </Link>
                    </nav>
                </MDBCol>
            </div>

            <div>
                {vendors.map((vendor) => (
                    <Link to={`/vendors/${vendor._id}`} key={vendor._id} >
                        <div class="row" style={{ marginTop: '10px', padding: '0' }}>
                            <div className="col-md-2" ></div>
                            <div className="col-md-10 " >
                                <div key={vendor._id} className='container1' onClick={() => setSelectedVendor(vendor)}>
                                    <div className="image-container">
                                        <div className="image-wrapper">
                                            {vendor.image ? (
                                                <img
                                                    src={`http://localhost:9002/uploads/${vendor.image.filename}`}
                                                    alt="image"
                                                    className="media"
                                                    style={{ width: '100%', height: '280px' }}
                                                />
                                            ) : (
                                                <p>No Image Available</p>
                                            )}
                                        </div>
                                    </div>

                                    <div className='data-container'>
                                        <h1 className="navbar-brand text-uppercase fw-bold">{vendor.brand}</h1>
                                        <p className="address" style={{ margin: '5px 0' }}>
                                            <FontAwesomeIcon icon={faMapMarker} className="me-2" />{vendor.officeaddress}
                                        </p>
                                        <p className="" style={{ margin: '5px 0' }}>
                                            <FontAwesomeIcon icon={faEnvelope} className="me-2" />{vendor.email}
                                        </p>
                                        <p className="average-rating" style={{ margin: '5px 0' }}>
                                            <StarRating rating={calculateAverageRating(vendor.ratings)} />
                                        </p>
                                        <p className="intro" style={{ margin: '5px 0', maxHeight: '3em', overflow: 'hidden' }}>{vendor.intro}</p>




                                        <p className="dash" style={{ margin: '8px 0' }}>-----------------------------------------------------------------------------------------</p>
                                        <a className='website' href={vendor.website} target="_blank">Website</a>
                                        <span style={{
                                            float: 'right',
                                            fontFamily: 'showcard gothic',
                                            fontSize: '20px',
                                            alignItems: 'center',
                                            color: '#f8f5f5',
                                            padding: '5px 10px 5px 10px',
                                            borderRadius: '3px'
                                        }}>
                                            <a href={`tel:${vendor.contactNumber}`}>
                                                <FontAwesomeIcon icon={faPhone} className="me-1" size="2x" />
                                            </a>
                                        </span>
                                        <span style={{
                                            float: 'right',
                                            fontFamily: 'showcard gothic',
                                            fontSize: '20px',
                                            alignItems: 'center',
                                            color: '#FFF',
                                            padding: '5px 10px 5px 10px',
                                            borderRadius: '3px',
                                        }}>
                                            <a href={`https://wa.me/${vendor.contactNumber}`} target="_blank">
                                                <FontAwesomeIcon icon={faWhatsapp} className="whatsapp-icon" size="2x" />
                                            </a>
                                        </span>
                                        <div style={{ position: 'absolute', right: 0, bottom: 0, paddingRight: '20px' }}>
                                            <h4 className='price'>Starting from Pkr {vendor.startingPrice}</h4>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </Link>
                ))}
            </div>
        </>
    );
}

export default VendorService;



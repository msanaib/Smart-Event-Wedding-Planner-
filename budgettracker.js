import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import Footer from './footer';

const BudgetTracker = () => {
  const [vendors, setVendors] = useState([]);
  const [selectedService, setSelectedService] = useState('');
  const [selectedVendor, setSelectedVendor] = useState(null);
  const [budget, setBudget] = useState(0);

  useEffect(() => {
    axios
      .get(`http://localhost:9002/vendors`)
      .then((response) => {
        setVendors(response.data);
      })
      .catch((error) => console.error('Error fetching vendors:', error));
  }, []);

  const handleServiceSelection = (service) => {
    setSelectedService(service);
    setSelectedVendor(null); // Reset selected vendor when changing the service
  };

  const handleVendorSelection = (vendor) => {
    setSelectedVendor(vendor);
  };

  const addToBudget = () => {
    if (selectedVendor) {
      setBudget((prevBudget) => prevBudget + parseFloat(selectedVendor.startingPrice));
    }
  };

  return (
    <>
      <nav className="navbar navbar-expand-md navbar-dark bg-dark al justify-content-center">
        <div>
          <Link to="/" style={{ padding: '7px', fontSize: '16px', textDecoration: 'none', color: 'white' }}>Home</Link>
        </div>

        <div className="d-flex justify-content-center align-items-center flex-grow-1">
          <h1 className="navbar-brand display-h1 text-uppercase fw-bold mb-2" style={{ padding: '15px', fontSize: '24px' }}>Budget Tracker</h1>
        </div>
      </nav>
      <div className="container-fluid">
        <div className="row">
          <div className="col-md-3 registration-image"></div>
          <div className="col-md-6 registration-form">
            <div className="budget-tracker">
              <div className="budget-tracker__content">
                <div className="budget-tracker__items">
                  {Array.from(new Set(vendors.map((vendor) => vendor.service))).map((service, index) => (
                    <div
                      key={index}
                      className={`budget-tracker__item${selectedService === service ? ' active' : ''}`}
                      onClick={() => handleServiceSelection(service)}
                      style={{ cursor: 'pointer' }}
                    >
                      <span className="budget-tracker__item-name text-uppercase fw-bold mx-auto my-3" style={{ float: 'right' }}>{service}</span>
                      
                    </div>
                  ))}
                </div>
                {selectedService && (
                  <div className="budget-tracker__details">
                    <h3 className="place-orderbutton" style={{marginLeft:'20px',marginTop:'10px'}}>{selectedService}</h3>
                    <select
                      onChange={(e) => handleVendorSelection(JSON.parse(e.target.value))}
                      value={selectedVendor ? JSON.stringify(selectedVendor) : ''}
                    >
                      <option value="">Select {selectedService} Vendor</option>
                      {vendors
                        .filter((vendor) => vendor.service === selectedService)
                        .map((vendor) => (
                          <option  key={vendor.id} value={JSON.stringify(vendor)}>
                            {vendor.name} - Starting Price: {vendor.startingPrice}
                          </option>
                        ))}
                    </select>
                    <button className="place-orderbutton" style={{marginLeft:'20px',marginTop:'10px'}} onClick={addToBudget}>Add to Budget</button>
                  </div>
                )}
                <div className="budget-tracker__total">
                  <span className="budget-tracker__total-label">Total Budget:</span>
                  <span className="budget-tracker__total-amount">
                    Rs {budget.toFixed(2)}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};


export default BudgetTracker;
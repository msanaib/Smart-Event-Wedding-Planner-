import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Axios from 'axios';
import './dashboard.css';
import StarRating from './starrating';

function AdminDashboard() {
  const [vendorCount, setVendorCount] = useState(0);
  const [userCount, setUserCount] = useState(0);
  const [ordersWithVendors, setOrdersWithVendors] = useState([]);
  const [vendorsWithRatings, setVendorsWithRatings] = useState([]);

  const calculateAverageRating = (ratings) => {
    if (ratings.length === 0) {
      return 0;
    }

    const total = ratings.reduce((sum, rating) => sum + rating.rating, 0);
    return total / ratings.length;
  };

  const handleDeleteVendor = (vendorId) => {

    Axios.delete(`http://localhost:9002/vendors/${vendorId}`)
      .then((response) => {
        alert('Vendor deleted successfully');
      })
      .catch((error) => {
        console.error('Error deleting vendor:', error);
        alert('Failed to delete the vendor. Please try again.');
      });
  };


  useEffect(() => {
    Axios.get('http://localhost:9002/vendors/count')
      .then((response) => {
        setVendorCount(response.data.count);
      })
      .catch((error) => {
        console.error('Error fetching vendor count:', error);
      });
  }, []);

  useEffect(() => {
    Axios.get('http://localhost:9002/vendors')
      .then((response) => {
        setVendorsWithRatings(response.data);
      })
      .catch((error) => {
        console.error('Error fetching vendors with ratings:', error);
      });
  }, []);

  useEffect(() => {
    Axios.get('http://localhost:9001/users/count')
      .then((response) => {
        setUserCount(response.data.count);
      })
      .catch((error) => {
        console.error('Error fetching user count:', error);
      });
  }, []);


  useEffect(() => {
    Axios.get('http://localhost:9003/orders/withVendors')
      .then((response) => {
        setOrdersWithVendors(response.data);
      })
      .catch((error) => {
        console.error('Error fetching orders with vendors:', error);
      });
  }, []);


  const calculateTotalOrdersByService = () => {
    const totalOrdersByService = {};

    ordersWithVendors.forEach((orderInfo) => {
      const service = orderInfo.vendorService;

      if (totalOrdersByService[service]) {
        totalOrdersByService[service] += 1;
      } else {
        totalOrdersByService[service] = 1;
      }
    });

    return totalOrdersByService;
  };

  const totalOrdersByService = calculateTotalOrdersByService();

  return (
    <div className='dashboard'>
      <nav className="navbar navbar-expand-md navbar-dark bg-black justify-content-center">
        <div>
          <Link to="/" style={{ padding: '7px', fontSize: '17px', textDecoration: 'none', color: 'white' }}>
            Back
          </Link>
        </div>
        <div className="d-flex justify-content-center align-items-center flex-grow-1">
          <h1 className="navbar-brand display-h1 text-uppercase fw-bold mb-2" style={{ padding: '15px', fontSize: '34px' }}>
            ADMIN DASHBOARD
          </h1>
        </div>
      </nav>
      <div className="admin-dashboard container">
        <div className="row">
          <div className="col-md-6">
            <div className="card mb-4">
              <div className="card-body">
                <h2 className="card-title">Total Vendors</h2>
                <p className="card-text display-4">{vendorCount}</p>
              </div>
            </div>
          </div>
          <div className="col-md-6">
            <div className="card mb-4">
              <div className="card-body">
                <h2 className="card-title">Total Users</h2>
                <p className="card-text display-4">{userCount}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="admin-dashboardcontainer">
        <div className="col-md-12">
          <h2 className="" style={{ color: 'black', marginLeft: '35%' }}>
            Total Orders Of Vendors
          </h2>
        </div>
        <div className="row">
          {vendorsWithRatings.map((vendor) => (
            <div key={vendor._id} className="history-tile4">
              <h3 className="card-title">{vendor.brand}</h3>
              <p className="card-text">Service: {vendor.service}</p>
              <p className="card-text">Number of Orders: {totalOrdersByService[vendor.service]}</p>
              <p className="average-rating" style={{ margin: '5px 0' }}>
                <StarRating rating={calculateAverageRating(vendor.ratings)} />
              </p>
              <button
                className="btn btn-danger"
                onClick={() => handleDeleteVendor(vendor._id)}
              >
                Delete Vendor
              </button>
            </div>
          ))}
        </div>
      </div>



    </div>
  );
}

export default AdminDashboard;
/*{Object.keys(totalOrdersByService).map((service) => (
            <div key={service}>
              <div className="history-tile4">
                <h3 className="card-title">{service}</h3>
                <p className="card-text">Number of Orders: {totalOrdersByService[service]}</p>

                {vendorsWithRatings
                  .filter((vendor) => vendor.service === service)
                  .map((vendor) => (
                    <div key={vendor._id}>
                      <p className="card-text">Brand: {vendor.brand}</p>
                      <p className="average-rating" style={{ margin: '5px 0' }}>
                        <StarRating rating={calculateAverageRating(vendor.ratings)} />
                      </p>
                      <button
                        className="btn btn-danger"
                        onClick={() => handleDeleteVendor(vendor._id)}
                      >
                        Delete Vendor
                      </button>
                    </div>
                  ))}
              </div>
            </div>
          ))} */
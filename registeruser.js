import React, { useState } from 'react';
import Axios from 'axios';
import { Link } from 'react-router-dom';
import Footer from './footer';
import './register.css';
import 'bootstrap/dist/css/bootstrap.min.css';

const RegistrationUser = () => {
  const [name, setName] = useState('');
  const [contactNumber, setContactNumber] = useState('');
  const [address, setAddress] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      alert('Passwords do not match');
      return;
    }


    if (!/^[A-Za-z ]+$/.test(name)) {
      alert("Name should contain only letters and spaces.");
      return;
    }

    if (!/^\d+$/.test(contactNumber)) {
      alert('Contact number should contain only numbers.');
      return;
    }

    if (!/^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/.test(password)) {
      alert('Password should be at least 8 characters and include both letters and numbers.');
      return;
    }


    const signup = {
      name,
      contactNumber,
      address,
      email,
      password,
    };

    console.log('Data to be sent:', signup);

    try {
      const response = await Axios.post('http://localhost:9001/users', signup);
      console.log('Response from server:', response.data); // Add this line
      setName('');
      setContactNumber('');
      setAddress('');
      setEmail('');
      setPassword('');
      setConfirmPassword('');
      console.log('Data added successfully:', response.data);
    } catch (error) {
      console.error('Error:', error);
    }
  };

  return (
    <>
      <div id="registration-form">
        <nav className="navbar navbar-expand-md navbar-dark bg-dark al justify-content-center">
          <div>
            <Link to="/" style={{ padding: '7px', fontSize: '14px', textDecoration: 'none', color: 'white' }}>Back</Link>
          </div>
          <div className="d-flex justify-content-center align-items-center flex-grow-1">
            <h1 className="navbar-brand display-h1 text-uppercase fw-bold mb-2" style={{ padding: '15px', fontSize: '34px' }}>Registration</h1>
          </div>
        </nav>

        <div className="container-fluid1">
          <div className="row">
            <div className="col-md-4 registration-image"></div>
            <div className="col-md-4">
              <h2 className="display-h1 text-uppercase fw-bold mb-2" style={{ color: 'black', textAlign: 'center' }}>Sign Up</h2>
              <form onSubmit={handleSubmit}>
                <div className="form-group2 text-uppercase fw-bold mx-auto my-1">
                  <label htmlFor="name">Name:</label></div>
                <input
                  type="text"
                  className="form-control"
                  id="name"
                  required
                  placeholder="Enter your name"
                  autoComplete="off"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />

                <div className="form-group2 text-uppercase fw-bold mx-auto my-1">
                  <label htmlFor="contactNumber">Contact Number:</label></div>
                <input
                  type="tel"
                  id="contactNumber"
                  className="form-control"
                  required
                  placeholder="Enter your contact number"
                  autoComplete="off"
                  value={contactNumber}
                  onChange={(e) => setContactNumber(e.target.value)}
                />

                <div className="form-group2 text-uppercase fw-bold mx-auto my-1">
                  <label htmlFor="address">Address:</label></div>
                <input
                  type="text"
                  className="form-control"
                  id="address"
                  required
                  placeholder="Enter your address"
                  autoComplete="off"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                />

                <div className="form-group2 text-uppercase fw-bold mx-auto my-1">
                  <label htmlFor="email">Email:</label></div>
                <input
                  type="email"
                  className="form-control"
                  id="email"
                  required
                  placeholder="Enter your email"
                  autoComplete="off"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />

                <div className="form-group2 text-uppercase fw-bold mx-auto my-1">
                  <label htmlFor="password">Password:</label></div>
                <input
                  type="password"
                  className="form-control"
                  id="password"
                  required
                  placeholder="Enter your password"
                  autoComplete="off"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <div className="form-group2 text-uppercase fw-bold mx-auto my-1">
                  <label htmlFor="confirmPassword">Confirm Password:</label></div>
                <input
                  type="password"
                  id="confirmPassword"
                  required
                  className="form-control"
                  placeholder="Re-enter your password"
                  autoComplete="off"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                />

                <button type="submit" className="btn btn-primary navbar-dark bg-dark al mx-auto my-1">Register</button>
              </form>

              <div style={{ display: 'flex', alignItems: 'center' }}>
                <p style={{ paddingRight: '26px', margin: '0', color: '#000000' }}>Already have an account ? </p>
                <span style={{ marginLeft: '10px' }}>
                  <Link to='/login' className="btn btn-primary navbar-dark bg-dark al mx-auto my-4">Login</Link>
                </span>
              </div>
            </div>
            <div className="col-md-4 registration-form"></div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default RegistrationUser;

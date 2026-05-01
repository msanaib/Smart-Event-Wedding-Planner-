import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './login.css';
import { useNavigate } from 'react-router-dom';
import myImage3 from 'D:/fyp/src/images/login2.jpg';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!email || !password) {
      alert('Please fill out both email and password fields.');
      return;
    }

    try {
      const response = await fetch('http://localhost:9001/users/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      if (response.ok) {
        const data = await response.json();
        if (data.token) {
          localStorage.setItem('jwtToken', data.token);
          localStorage.setItem('userEmail', email);

          alert('Login successful!');
          setEmail('');
          setPassword('');
          navigate('/');
        } else {
          alert('Invalid credentials. Please try again.');
        }
      } else {
        alert('Invalid credentials. Please try again.');
      }
    } catch (error) {
      console.error('Error:', error);
    }
  };



  return (
    <div className="login-container">
      <div className="row">
        <div className="col-md-5">
          <img src={myImage3} alt="Login" style={{ maxWidth: '100%', height: '100%' }} />
        </div>
        <div className="col-md-7">
          <form className="login-form" onSubmit={handleSubmit}>
            <h1 className="form-group navbar-brand display-h1 text-uppercase fw-bold mx-auto my-3"
              style={{ fontSize: '24px', padding: '30px 0px 20px 0', color: 'black' }}
            >Login</h1>

            <div className="form-group">
              <label htmlFor="email">Email *</label>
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
            </div>

            <div className="form-group">
              <label htmlFor="password">Password *</label>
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
            </div>

            <div style={{ display: 'flex', alignItems: 'center' }}>
              <button type="submit" className="btn btn-primary navbar-dark bg-dark al">Login</button>
              <span style={{ marginLeft: '10px' }}>
                <Link to="/" className="back btn btn-primary navbar-dark bg-dark al mx-auto my-4">Back</Link>
              </span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center' }}>
                <p style={{ paddingRight: '26px', margin: '0', color: '#000000' }}>Don't have an account ? </p>
                <span style={{ marginLeft: '10px' }}>
                  <Link to='/registeruser' className="btn btn-primary navbar-dark bg-dark al mx-auto my-4">Signup</Link>
                </span>
              </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;

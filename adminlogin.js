import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const AdminLogin = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loggedIn, setLoggedIn] = useState(false);
  const [loginError, setLoginError] = useState(false);
  const navigate = useNavigate();

  const handleLogin = () => {
    if (username === 'admin' && password === 'password') {
      setLoggedIn(true);
      setLoginError(false);
      navigate('/dashboard');
    } else {
      setLoggedIn(false);
      setLoginError(true);
    }
  };

  if (loggedIn) {
    return (
      <div>
        <h1>Welcome, Admin!</h1>
      </div>
    );
  }

  return (
    <div>
      <nav className="navbar navbar-expand-md navbar-dark bg-primary justify-content-center">
        <div className="d-flex justify-content-center align-items-center flex-grow-1">
          <h1 className="navbar-brand display-h1 text-uppercase fw-bold mb-2" style={{ padding: '15px', fontSize: '34px' }}>ADMIN LOGIN</h1>
        </div>
      </nav>
      <div className="centered-input-container">
        {loginError && <p>Invalid username or password. Please try again.</p>}
        <input
          type="text"
          placeholder="Username"
          className="form-control"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <input
          type="password"
          placeholder="Password"
          className="form-control"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        
      </div>
      <div className="center-container">
          <button onClick={handleLogin} className="place-orderbutton">Login</button>
        </div>
    </div>
  );
};

export default AdminLogin;
import React from 'react';
import { useNavigate } from 'react-router-dom';

const Logout = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('jwtToken');
    localStorage.removeItem('vendorEmail'); 
    localStorage.removeItem('userEmail'); // Remove the JWT token or authentication data
    navigate('/'); // Redirect to the login page or any other desired route
  };

  return (
    <div className="center-container">
      <button onClick={handleLogout} style={{backgroundColor: '#000000',
    color: '#fff',
    borderRadius: '5px',
    fontWeight: 'bold',
    fontSize: '18px',
    textalign: 'center',
    border: 'none',
    padding: '12px',
    marginTop: '50px',
    marginLeft: '570px'}}>Logout</button>
    </div>
  );
};

export default Logout;

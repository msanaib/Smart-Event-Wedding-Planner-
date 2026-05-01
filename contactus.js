import React from "react";
import { Link } from 'react-router-dom';
import { useState } from "react";
import 'bootstrap/dist/css/bootstrap.min.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {  faHome,faPhone, faEnvelope } from '@fortawesome/free-solid-svg-icons';
import { faFacebook, faInstagram, faLinkedin, faTwitter } from '@fortawesome/free-brands-svg-icons';
import './contactus.css';
const ContactUs = () => {
    const [firstname, setFirstName] = useState('');
    const [secondname, setSecondName] = useState('');
    const [contactNumber, setContactNumber] = useState('');
    const [email, setEmail] = useState('');
    const [msg, setMsg] = useState('');

  
    const handleSubmit = (e) => {
        e.preventDefault();
          const message = {
            firstname,
            secondname,
            contactNumber,
            email,
            msg,
          };

        fetch('http://localhost:8000/users', {
            method: 'POST',
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(message)
        }).then(() => {
            // Clear the state values
            setFirstName('');
            setSecondName('');
            setContactNumber('');
            setEmail('');
            setMsg('');
            alert('Message Sent successfully!');
            console.log('Data added successfully');
        }).catch((error) => {
            console.error('Error:', error);
        });
    }
        return ( 
        <>
        <header>
            <div className="box">
                <h1 className="cont form-group navbar-brand text-uppercase fw-bold mx-auto my-3">Contact Us
                </h1>
                <form onSubmit={handleSubmit}>
                <div className="form-container">
                    <div style={{ display: 'flex', alignItems: 'center' }}>
                    <div className="form-group1">
                        <input type="text"
                        className="form-control2"
                        id="name" 
                        required 
                        placeholder="First Name"
                        autoComplete="off"
                        value={firstname}
                        onChange={(e) => setFirstName(e.target.value)}/>
                    </div>
                    <span style={{ marginLeft: '10px' }}>
                    <div className="form-group" >
                        <input type="text"
                        className="form-control2"
                        id="name" 
                        required 
                        placeholder="Second Name"
                        autoComplete="off"
                        value={secondname}
                        onChange={(e) => setSecondName(e.target.value)} />
                    </div>
                    </span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center' }}>
                    <div className="form-group1">
                        <input type="tel"
                        id="contactNumber" 
                        className="form-control2" 
                        required 
                        placeholder="Enter your contact number" 
                        autoComplete="off"
                        value={contactNumber} 
                        onChange={(e) => setContactNumber(e.target.value)} />
                    </div>
                    <span style={{ marginLeft: '10px' }}>
                    <div className="form-group">
                        <input type="email" 
                        className="form-control2" 
                        id="email" 
                        required 
                        placeholder="Enter your email"
                        autoComplete="off"
                        value={email} 
                        onChange={(e) => setEmail(e.target.value)} />
                    </div>
                    </span>
                    </div>

                    <div className="form-group msg">
                        <textarea
                        id="msg" 
                        required 
                        placeholder="Message"
                        autoComplete="off"
                        rows={4}
                        value={msg} 
                        onChange={(e) => setMsg(e.target.value)} />
                    </div>
                    </div>
                    <div className="form-group" style={{padding:'0px 0px 0px 100px'}}>
                    <button onClick={handleSubmit} type="submit" className="btn btn-primary navbar-dark bg-dark al mx-auto my-4">Send Message</button>
                    </div>
                </form>
            </div>
            <div className="box2">
                <h1 className="navbar-brand display-h1 text-uppercase fw-bold " style={{fontSize: '24px'}}>Request a Call Back</h1>
                <p>________________________________________</p>
                <p style={{fontSize: '12px'}}>This project aims to offers users everything they need to plan and execute their dream event.</p>
                <p><FontAwesomeIcon icon={faPhone} className="me-2" size="1.5x"/> + 92 3422832420</p>
                <p><FontAwesomeIcon icon={faEnvelope} className="me-2" size="1.5x" />smarte&wp@gmail.com </p>
                <p><FontAwesomeIcon icon={faHome} className="me-2" size="1.5x"/>E-8 Islamabad Pakistan</p>
                <p>________________________________________</p>

                <div className="social-icons-container d-flex align-items-center">
                    <a href="https://www.facebook.com/your-facebook-page"
                    target="_blank"
                    rel="noopener noreferrer"
                    className='me-4 text-reset social-icons'>
                    <FontAwesomeIcon icon={faFacebook} size="2x"/>
                    </a>

                    <div className="spacer"></div>

                    <a href="https://www.twitter.com/your-instagram-page"
                        target="_blank"
                        rel="noopener noreferrer"
                        className='me-4 text-reset social-icons'>
                        <FontAwesomeIcon icon={faTwitter} size="2x"/>
                    </a>

                    <div className="spacer"></div>

                    <a href="https://www.instagram.com/your-instagram-page"
                        target="_blank"
                        rel="noopener noreferrer"
                        className='me-4 text-reset social-icons'>
                        <FontAwesomeIcon icon={faInstagram} size="2x"/>
                    </a>

                    <div className="spacer"></div> 

                    <a href="https://www.linkedin.com/your-instagram-page"
                        target="_blank"
                        rel="noopener noreferrer" 
                        className='me-4 text-reset social-icons'>
                        <FontAwesomeIcon icon={faLinkedin} size="2x"/>
                    </a>
                </div>    
            </div>
            <div>
                <Link to="/" style={{ padding: '7px', fontSize: '15px', textDecoration: 'none', color: 'white',display:'block' }}>Back</Link>
            </div>
        </header>
    </>
     );
}
 
export default ContactUs;
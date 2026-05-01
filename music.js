import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import VideoPlayer from 'D:/fyp/src/images/music.mp4';
import music from 'D:/fyp/src/images/music.jpg';
import music1 from 'D:/fyp/src/images/music1.jpg';
import music2 from 'D:/fyp/src/images/music2.jpg';
import { useEffect, useRef, useState } from "react";
import {faMapMarker , faPhone} from '@fortawesome/free-solid-svg-icons';
import {faWhatsapp } from '@fortawesome/free-brands-svg-icons';
import RegistrationPage from './registervendor';
import { Link } from 'react-router-dom';
import Footer from './footer';

const Music = () => {
        const ref = useRef(null);
  const [focus, setFocus] = useState(false);

  const loop = () => {
    ref.current.play();
  };

  const onEndedLoop = () => {
    if (focus)
      loop(); // when ended check if its focused then loop
  };

  useEffect(() => {
    if (focus)
      loop(); // when focused then loop
  }, [focus]);


  return (
    <><div className="col md-12">
    <nav className="navbar navbar-expand-md navbar-dark bg-dark al justify-content-center">
    <div >
      <Link to="/" style={{ padding: '7px', fontSize: '17px',textDecoration:'none',color:'white' }}>Home</Link>
  </div>

  <div className="d-flex justify-content-center align-items-center flex-grow-1">
      <h1 className="navbar-brand display-h1 text-uppercase fw-bold mb-2" style={{ padding: '15px', fontSize: '34px',color:'white' }}>Music DJS</h1>
  </div>

  <a href="#registration-form" style={{ padding: '7px', fontSize: '24px',textDecoration:'none',color:'white' }}>Register</a>
      </nav>
      </div>
       <div class='container2'>
        <video
          id="video"
          ref={ref}
          autoPlay
          onMouseOver={() => setFocus(true)}
          onMouseOut={() => setFocus(false)}
          muted={false}
          src={VideoPlayer}
          onEnded={onEndedLoop}>
        </video>
      </div>


      <div class="container-two">
        <div class="column image">
          <div class="image-overlay">
            <img src={music} alt="Image" />
          </div>
        </div>
        <div class="column text">
            <h2 style={{ textAlign: 'center', fontSize: '44px',fontWeight:'40px',fontFamily:'Poppins sans-serif' }}>DJ Saad</h2>
            <p style={{ margin: '5px 0' }}>
                <FontAwesomeIcon icon={faMapMarker} className="me-2"/>Office # 23 Rahat Plaza 1st Floor Near PSO, F8 Markaz Islamabad</p>
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam aliquet tellus velit, id consequat odio placerat id.
                Sed consectetur urna sed nisi interdum viverra. Nullam cursus libero quis nibh congue, eget condimentum nisi viverra.
                Duis ultricies convallis lacus id pulvinar.</p>
            <p style={{ margin: '8px 0' }}>-----------------------------------------------------------------------------------------</p>
            <a className='website' style={{backgroundColor:'rgba(37, 37, 37, 0.8)'}} href="http://www.naveedcaterers.pk" target="_blank">Website</a>
            <span style={{
                float:'right',
                fontFamily: 'showcard gothic',
                fontSize: '20px',
                color: '#f8f5f5',
                padding: '5px 10px 5px 10px',
                borderRadius: '3px'
                }}>
                <a href="tel:03422832420">
                <FontAwesomeIcon icon={faPhone} className="me-1" size="2x"/></a>                     
            </span>
            <span style={{
                float:'right',
                fontFamily: 'showcard gothic',
                fontSize: '20px',
                color: '#FFF',
                padding: '5px 10px 5px 10px',
                backgroundcolor: '#25d366',
                borderradius: '3px',
                }}>
                <a href="https://wa.me/03422832420" target="_blank">
                <FontAwesomeIcon icon={faWhatsapp} className="whatsapp-icon" size="2x"/></a> 
            </span>
            <div className="email" style={{color:'white'}}>
                <a href="mailto:dj.saad@example.com">EMAIL US </a>
            </div>
        </div>
      </div>


      <div class="container-two">
        <div class="column image">
          <div class="image-overlay">
            <img src={music1} alt="Image" />
          </div>
        </div>
        <div class="column text">
            <h2 style={{ textAlign: 'center', fontSize: '44px',fontWeight:'40px',fontFamily:'Poppins sans-serif' }}>DJ Ali</h2>
            <p style={{ margin: '5px 0' }}>
                <FontAwesomeIcon icon={faMapMarker} className="me-2"/>Office # 23 Rahat Plaza 1st Floor Near PSO, F8 Markaz Islamabad</p>
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam aliquet tellus velit, id consequat odio placerat id.
                Sed consectetur urna sed nisi interdum viverra. Nullam cursus libero quis nibh congue, eget condimentum nisi viverra.
                Duis ultricies convallis lacus id pulvinar.</p>
            <p style={{ margin: '8px 0' }}>-----------------------------------------------------------------------------------------</p>
            <a className='website' style={{backgroundColor:'rgba(37, 37, 37, 0.8)'}} href="http://www.naveedcaterers.pk" target="_blank">Website</a>
            <span style={{
                float:'right',
                fontFamily: 'showcard gothic',
                fontSize: '20px',
                color: '#f8f5f5',
                padding: '5px 10px 5px 10px',
                borderRadius: '3px'
                }}>
                <a href="tel:03422832420">
                <FontAwesomeIcon icon={faPhone} className="me-1" size="2x"/></a>                     
            </span>
            <span style={{
                float:'right',
                fontFamily: 'showcard gothic',
                fontSize: '20px',
                color: '#FFF',
                padding: '5px 10px 5px 10px',
                backgroundcolor: '#25d366',
                borderradius: '3px',
                }}>
                <a href="https://wa.me/03422832420" target="_blank">
                <FontAwesomeIcon icon={faWhatsapp} className="whatsapp-icon" size="2x"/></a> 
            </span>
            <div className="email" style={{color:'white'}}>
                <a href="mailto:dj.ali@example.com">EMAIL US </a>
            </div>
        </div>
      </div>

      <div class="container-two">
        <div class="column image">
          <div class="image-overlay">
            <img src={music2} alt="Image" />
          </div>
        </div>
        <div class="column text">
            <h2 style={{ textAlign: 'center', fontSize: '44px',fontWeight:'40px',fontFamily:'Poppins sans-serif' }}>DJ Zain</h2>
            <p style={{ margin: '5px 0' }}>
                <FontAwesomeIcon icon={faMapMarker} className="me-2"/>Office # 23 Rahat Plaza 1st Floor Near PSO, F8 Markaz Islamabad</p>
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam aliquet tellus velit, id consequat odio placerat id.
                Sed consectetur urna sed nisi interdum viverra. Nullam cursus libero quis nibh congue, eget condimentum nisi viverra.
                Duis ultricies convallis lacus id pulvinar.</p>
            <p style={{ margin: '8px 0' }}>-----------------------------------------------------------------------------------------</p>
            <a className='website' style={{backgroundColor:'rgba(37, 37, 37, 0.8)'}} href="http://www.naveedcaterers.pk" target="_blank">Website</a>
            <span style={{
                float:'right',
                fontFamily: 'showcard gothic',
                fontSize: '20px',
                color: '#f8f5f5',
                padding: '5px 10px 5px 10px',
                borderRadius: '3px'
                }}>
                <a href="tel:03422832420">
                <FontAwesomeIcon icon={faPhone} className="me-1" size="2x"/></a>                     
            </span>
            <span style={{
                float:'right',
                fontFamily: 'showcard gothic',
                fontSize: '20px',
                color: '#FFF',
                padding: '5px 10px 5px 10px',
                backgroundcolor: '#25d366',
                borderradius: '3px',
                }}>
                <a href="https://wa.me/03422832420" target="_blank">
                <FontAwesomeIcon icon={faWhatsapp} className="whatsapp-icon" size="2x"/></a> 
            </span>
            <div className="email" style={{color:'white'}}>
                <a href="mailto:dj.zain@example.com">EMAIL US </a>
            </div>
        </div>
      </div>


      <RegistrationPage />
      <Footer />
        </>
     );
}
 
export default Music;
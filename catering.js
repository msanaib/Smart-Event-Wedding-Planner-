import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import myImage from 'D:/fyp/src/images/cat.jpg';
import myImage1 from 'D:/fyp/src/images/cat1.jpg';
import myImage2 from 'D:/fyp/src/images/cat2.jpg';
import myImage3 from 'D:/fyp/src/images/cat3.jpg';
import { faMapMarker, faPhone } from '@fortawesome/free-solid-svg-icons';
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons';
import './catering.css';
import { Link } from 'react-router-dom';
import Footer from './footer';
import { MDBCol } from 'mdb-react-ui-kit';
const Catering = () => {
    return (
        <><div className="col md-12">
            <MDBCol md="12" lg="12" xl="12">
                <nav className="navbar navbar-expand-md navbar-dark brown-bg al justify-content-center">
                    <div >
                        <Link to="/" style={{ padding: '7px', fontSize: '17px', textDecoration: 'none', color: 'white' }}>Home</Link>
                    </div>

                    <div className="d-flex justify-content-center align-items-center flex-grow-1">
                        <h1 className="navbar-brand display-h1 text-uppercase fw-bold mb-2" style={{ padding: '15px', fontSize: '34px' }}>Catering</h1>
                    </div>

                    <a href="#registration-form" style={{ padding: '7px', fontSize: '17px', textDecoration: 'none', color: 'white' }}>Register</a>
                </nav>
            </MDBCol>
        </div>
            <div class="row" style={{ marginTop: '10px', padding: '0' }}>
                <div className="col-md-2" ></div>
                <div className="col-md-10 " >
                    <div className='container1'>
                        <div className="image-container">
                            <img src={myImage} alt='image' className='media' style={{ width: '100%', height: '280px' }} />
                        </div>
                        <div className='data-container'>
                            <h1 className="navbar-brand text-uppercase fw-bold">Naveed Caterers</h1>
                            <p className="address" style={{ margin: '5px 0' }}>
                                <FontAwesomeIcon icon={faMapMarker} className="me-2" />Office # 23 Rahat Plaza 1st Floor Near PSO, F8 Markaz Islamabad</p>
                            <p className="intro" style={{ margin: '5px 0' }}>Naveed’s has been involved in the food industry for decades, and is
                                one of the first names in quality grains and spices.The logical step to carry the name forward . We have
                                open up a restaurant serving local cuisine to the residents of Islamabad.</p>
                            <p className="dash" style={{ margin: '8px 0' }}>-----------------------------------------------------------------------------------------</p>
                            <a className='website' href="http://www.naveedcaterers.pk" target="_blank">Website</a>
                            <span style={{
                                float: 'right',
                                fontFamily: 'showcard gothic',
                                fontSize: '20px',
                                alignItems: 'center',
                                color: '#f8f5f5',
                                padding: '5px 10px 5px 10px',
                                borderRadius: '3px'
                            }}>
                                <a href="tel:03422832420">
                                    <FontAwesomeIcon icon={faPhone} className="me-1" size="2x" /></a>
                            </span>
                            <span style={{
                                float: 'right',
                                fontFamily: 'showcard gothic',
                                fontSize: '20px',
                                alignItems: 'center',
                                color: '#FFF',
                                padding: '5px 10px 5px 10px',
                                backgroundcolor: '#25d366',
                                borderradius: '3px',
                            }}>
                                <a href="https://wa.me/03422832420" target="_blank">
                                    <FontAwesomeIcon icon={faWhatsapp} className="whatsapp-icon" size="2x" /></a>
                            </span>
                            <div style={{ position: 'absolute', right: 0, bottom: 0, paddingRight: '20px' }}>
                                <h4 className='price'>Starting from Pkr 10000....</h4>
                            </div>

                        </div>
                    </div>

                    <div className='container1' >
                        <div className="image-container" >
                            <img src={myImage1} alt='image' class='media' style={{ width: '100%', height: '280px' }} />
                        </div>
                        <div className='data-container'>
                            <h1 className="navbar-brand display-h1 text-uppercase fw-bold mb-1" >Tabis Catering Service</h1>
                            <p className="address" style={{ margin: '5px 0' }}>
                                <FontAwesomeIcon icon={faMapMarker} className="me-2" />Office # 23 Rahat Plaza 1st Floor Near PSO, F8 Markaz Islamabad</p>
                            <p className="intro" style={{ margin: '5px 0' }}>Naveed’s has been involved in the food industry for decades, and is
                                one of the first names in quality grains and spices.The logical step to carry the name forward
                                was to use these superior ingredients in recipes handed down in the family for generations and
                                open up a restaurant serving local cuisine to the residents of Islamabad.</p>
                            <p className="dash" style={{ margin: '8px 0' }}>-----------------------------------------------------------------------------------------</p>
                            <a className='website' href="http://www.naveedcaterers.pk" target="_blank">Website</a>
                            <span style={{
                                float: 'right',
                                fontFamily: 'showcard gothic',
                                fontSize: '20px',
                                alignItems: 'center',
                                color: '#f8f5f5',
                                padding: '5px 10px 5px 10px',
                                borderRadius: '3px'
                            }}>
                                <a href="tel:03422832420">
                                    <FontAwesomeIcon icon={faPhone} className="me-1" size="2x" /></a>
                            </span>
                            <span style={{
                                float: 'right',
                                fontFamily: 'showcard gothic',
                                fontSize: '20px',
                                alignItems: 'center',
                                color: '#FFF',
                                padding: '5px 10px 5px 10px',
                                backgroundcolor: '#25d366',
                                borderradius: '3px',
                            }}>
                                <a href="https://wa.me/03422832420" target="_blank">
                                    <FontAwesomeIcon icon={faWhatsapp} className="whatsapp-icon" size="2x" /></a>
                            </span>
                        </div>
                    </div>
                    <div className='container1'>
                        <div className="image-container" >
                            <img src={myImage2} alt='image' class='media' style={{ width: '100%', height: '280px' }} />
                        </div>
                        <div className='data-container'>
                            <h1 className="navbar-brand display-h1 text-uppercase fw-bold mb-1"  >Rest Name</h1>
                            <p className="address" style={{ margin: '5px 0' }}>
                                <FontAwesomeIcon icon={faMapMarker} className="me-2" />Office # 23 Rahat Plaza 1st Floor Near PSO, F8 Markaz Islamabad</p>
                            <p className="intro" style={{ margin: '5px 0' }}>Naveed’s has been involved in the food industry for decades, and is
                                one of the first names in quality grains and spices.The logical step to carry the name forward
                                was to use these superior ingredients in recipes handed down in the family for generations and
                                open up a restaurant serving local cuisine to the residents of Islamabad.</p>
                            <p className="dash" style={{ margin: '8px 0' }}>-----------------------------------------------------------------------------------------</p>
                            <a className='website' href="http://www.naveedcaterers.pk" target="_blank">Website</a>
                            <span style={{
                                float: 'right',
                                fontFamily: 'showcard gothic',
                                fontSize: '20px',
                                alignItems: 'center',
                                color: '#f8f5f5',
                                padding: '5px 10px 5px 10px',
                                borderRadius: '3px'
                            }}>
                                <a href="tel:03422832420">
                                    <FontAwesomeIcon icon={faPhone} className="me-1" size="2x" /></a>
                            </span>
                            <span style={{
                                float: 'right',
                                fontFamily: 'showcard gothic',
                                fontSize: '20px',
                                alignItems: 'center',
                                color: '#FFF',
                                padding: '5px 10px 5px 10px',
                                backgroundcolor: '#25d366',
                                borderradius: '3px',
                            }}>
                                <a href="https://wa.me/03422832420" target="_blank">
                                    <FontAwesomeIcon icon={faWhatsapp} className="whatsapp-icon" size="2x" /></a>
                            </span>
                        </div>
                    </div>
                    <div className='container1'>
                        <div className="image-container" >
                            <div class="image-wrapper">
                                <img src={myImage3} alt='image' class='media' style={{ width: '100%', height: '280px' }} />
                            </div>
                        </div>
                        <div className='data-container'>
                            <h1 className="navbar-brand display-h1 text-uppercase fw-bold mb-1">Rest Name</h1>
                            <p className="address" style={{ margin: '5px 0' }}>
                                <FontAwesomeIcon icon={faMapMarker} className="me-2" />Office # 23 Rahat Plaza 1st Floor Near PSO, F8 Markaz Islamabad</p>
                            <p className="intro" style={{ margin: '5px 0' }}>Naveed’s has been involved in the food industry for decades, and is
                                one of the first names in quality grains and spices.The logical step to carry the name forward
                                was to use these superior ingredients in recipes handed down in the family for generations and
                                open up a restaurant serving local cuisine to the residents of Islamabad.</p>
                            <p className="dash" style={{ margin: '8px 0' }}>-----------------------------------------------------------------------------------------</p>
                            <a className='website' href="http://www.naveedcaterers.pk" target="_blank">Website</a>
                            <span style={{
                                float: 'right',
                                fontFamily: 'showcard gothic',
                                fontSize: '20px',
                                alignItems: 'center',
                                color: '#f8f5f5',
                                padding: '5px 10px 5px 10px',
                                borderRadius: '3px'
                            }}>
                                <a href="tel:03422832420">
                                    <FontAwesomeIcon icon={faPhone} className="me-1" size="2x" /></a>
                            </span>
                            <span style={{
                                float: 'right',
                                fontFamily: 'showcard gothic',
                                fontSize: '20px',
                                alignItems: 'center',
                                color: '#FFF',
                                padding: '5px 10px 5px 10px',
                                backgroundcolor: '#25d366',
                                borderradius: '3px',
                            }}>
                                <a href="https://wa.me/03422832420" target="_blank">
                                    <FontAwesomeIcon icon={faWhatsapp} className="whatsapp-icon" size="2x" /></a>
                            </span>
                        </div>
                    </div>
                </div>
            </div>
            <Footer /></>
    );
}

export default Catering;
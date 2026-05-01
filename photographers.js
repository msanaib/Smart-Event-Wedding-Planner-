import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import photo from 'D:/fyp/src/images/photo.jpg';
import photo1 from 'D:/fyp/src/images/photo1.jpg';
import photo2 from 'D:/fyp/src/images/photo2.jpg';
import photo3 from 'D:/fyp/src/images/photo3.jpg';
import {faMapMarker , faPhone} from '@fortawesome/free-solid-svg-icons';
import {faWhatsapp } from '@fortawesome/free-brands-svg-icons';
import './catering.css';
import { Link } from 'react-router-dom';
import Footer from './footer';
const Photograph = () => {
    return (
        <><div className="col md-12">
            <nav className=" black-bg navbar navbar-expand-md justify-content-center ">
                <div >
                    <Link to="/" style={{ padding: '7px', fontSize: '17px',textDecoration:'none',color:'white' }}>Home</Link>
                </div>

                <div className="d-flex justify-content-center align-items-center flex-grow-1">
                    <h1 className="navbar-brand display-h1 text-uppercase fw-bold mb-2" style={{ padding: '15px', fontSize: '34px',color:'white' }}>Photographers</h1>
                </div>

                <a href="#registration-form" style={{ padding: '7px', fontSize: '24px',textDecoration:'none',color:'white' }}>Register</a>
            </nav>
            </div>
            <div class="row" style={{marginTop:'10px' , padding: '0'}}>
                <div className="col-md-2"></div>
                <div className="col-md-10">
                <div className='container1'>
                    <div className="image-container">
                        <img src={photo} alt='image' className='media' style={{ width: '100%', height: '280px' }}/>
                    </div>
                    <div className='data-container'>
                        <h1 className="navbar-brand display-h1 text-uppercase fw-bold mb-1" style={{ fontSize: '34px' }}>Nadir Toosy Photography</h1>
                        <p style={{ margin: '5px 0' }}>
                             <FontAwesomeIcon icon={faMapMarker} className="me-2"/>Office # 23 Rahat Plaza 1st Floor Near PSO, F8 Markaz Islamabad</p>
                        <p style={{ margin: '5px 0' }}>Nadir Toosy is a renowned photographer based in Islamabad. He specializes in wedding, portrait, and fashion photography. His work is known for its creative composition and capturing emotions.</p>
                        <p style={{ margin: '8px 0' }}>-----------------------------------------------------------------------------------------</p>
                        <a className='website' href="http://www.naveedcaterers.pk" target="_blank">Website</a>
                        <span style={{
                            float:'right',
                            fontFamily: 'showcard gothic',
                            fontSize: '20px',
                            alignItems:'center',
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
                            alignItems:'center',
                            color: '#FFF',
                            padding: '5px 10px 5px 10px',
                            backgroundcolor: '#25d366',
                            borderradius: '3px',
                            }}>
                        <a href="https://wa.me/03422832420" target="_blank">
                            <FontAwesomeIcon icon={faWhatsapp} className="whatsapp-icon" size="2x"/></a> 
                        </span><br></br>
                        <br></br>
                        <br></br>
                        <h4 style={{
                            float:'right',
                            fontSize: '15px'
                            }}>Starting from Pkr 10000.... </h4>
                    </div>
                </div>
                    
                <div className='container1' >
                    <div className="image-container" >
                    <img src={photo1} alt='image' class='media' style={{ width: '100%', height: '280px' }}/>
                    </div>
                    <div className='data-container'>
                        <h1 className="navbar-brand display-h1 text-uppercase fw-bold mb-1" style={{ fontSize:'34px'}} >Sibtain Haider Photography</h1>
                        <p style={{ margin: '5px 0' }}>
                             <FontAwesomeIcon icon={faMapMarker} className="me-2"/>Office # 23 Rahat Plaza 1st Floor Near PSO, F8 Markaz Islamabad</p>
                        <p style={{ margin: '5px 0' }}>Sibtain Haider is a professional photographer offering a range of services including weddings, events, and portraits. He is known for his attention to detail and ability to capture candid moments.</p>
                            <p style={{ margin: '8px 0' }}>-----------------------------------------------------------------------------------------</p>
                            <a className='website' href="http://www.naveedcaterers.pk" target="_blank">Website</a>
                            <span style={{
                            float:'right',
                            fontFamily: 'showcard gothic',
                            fontSize: '20px',
                            alignItems:'center',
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
                            alignItems:'center',
                            color: '#FFF',
                            padding: '5px 10px 5px 10px',
                            backgroundcolor: '#25d366',
                            borderradius: '3px',
                            }}>
                        <a href="https://wa.me/03422832420" target="_blank">
                                <FontAwesomeIcon icon={faWhatsapp} className="whatsapp-icon" size="2x"/></a> 
                                </span>
                    </div>
                </div> 
                <div className='container1'>
                    <div className="image-container" >
                    <img src={photo2} alt='image' class='media' style={{ width: '100%', height: '280px' }}/>
                    </div>
                    <div className='data-container'>
                        <h1 className="navbar-brand display-h1 text-uppercase fw-bold mb-1" style={{ fontSize:'34px'}} >Faisal Farooqui Photography</h1>
                        <p style={{ margin: '5px 0' }}>
                             <FontAwesomeIcon icon={faMapMarker} className="me-2"/>Office # 23 Rahat Plaza 1st Floor Near PSO, F8 Markaz Islamabad</p>
                        <p style={{ margin: '5px 0' }}>Faisal Farooqui is a well-known photographer in Islamabad. He has expertise in wedding photography, fashion shoots, and commercial assignments. His style combines classic and contemporary elements.</p>

                            <p style={{ margin: '8px 0' }}>-----------------------------------------------------------------------------------------</p>
                            <a className='website' href="http://www.naveedcaterers.pk" target="_blank">Website</a>
                            <span style={{
                            float:'right',
                            fontFamily: 'showcard gothic',
                            fontSize: '20px',
                            alignItems:'center',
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
                            alignItems:'center',
                            color: '#FFF',
                            padding: '5px 10px 5px 10px',
                            backgroundcolor: '#25d366',
                            borderradius: '3px',
                            }}>
                        <a href="https://wa.me/03422832420" target="_blank">
                                <FontAwesomeIcon icon={faWhatsapp} className="whatsapp-icon" size="2x"/></a> 
                                </span>
                    </div>
                </div> 
                <div className='container1'>
                    <div className="image-container" >
                    <img src={photo3} alt='image' class='media' style={{ width: '100%', height: '280px' }}/>
                    </div>
                    <div className='data-container'>
                        <h1 className="navbar-brand display-h1 text-uppercase fw-bold mb-1" style={{ fontSize:'34px'}} >Kashif Qadri Photography</h1>
                        <p style={{ margin: '5px 0' }}>
                             <FontAwesomeIcon icon={faMapMarker} className="me-2"/>Office # 23 Rahat Plaza 1st Floor Near PSO, F8 Markaz Islamabad</p>
                        <p style={{ margin: '5px 0' }}>Kashif Qadri is a talented photographer specializing in wedding
                         and event photography. His work reflects a blend of traditional and modern styles, 
                         capturing the essence of each moment.</p>
                            <p style={{ margin: '8px 0' }}>-----------------------------------------------------------------------------------------</p>
                            <a className='website' href="http://www.naveedcaterers.pk" target="_blank">Website</a>
                            <span style={{
                            float:'right',
                            fontFamily: 'showcard gothic',
                            fontSize: '20px',
                            alignItems:'center',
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
                            alignItems:'center',
                            color: '#FFF',
                            padding: '5px 10px 5px 10px',
                            backgroundcolor: '#25d366',
                            borderradius: '3px',
                            }}>
                        <a href="https://wa.me/03422832420" target="_blank">
                            <FontAwesomeIcon icon={faWhatsapp} className="whatsapp-icon" size="2x"/></a> 
                            </span>
                    </div>
                </div> 
            </div>
        </div>
        <Footer /></>
     );
}
 
export default Photograph;
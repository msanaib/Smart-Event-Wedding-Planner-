import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faHome, faPhone, faPrint, faEnvelope, faGlassCheers } from '@fortawesome/free-solid-svg-icons';
import { faFacebook, faGithub, faGoogle, faInstagram, faLinkedin, faTwitter } from '@fortawesome/free-brands-svg-icons';
import { MDBFooter, MDBRow, MDBCol, } from 'mdb-react-ui-kit';
import 'bootstrap/dist/css/bootstrap.min.css';

function Footer() {
    return (
        <><MDBFooter style={{backgroundColor: '#102C35'}} className='text-center text-lg-start text-muted'>
            <section className='d-flex justify-content-center justify-content-lg-between p-4 border-bottom'>
                <div className='me-5 d-none d-lg-block' style={{ color: 'white' }}>
                    <span>Get connected with us on social networks:</span>
                </div>

                <div className="social-icons-container d-flex align-items-center" style={{ color: 'white' }}>
                    <a href="https://www.facebook.com/your-facebook-page"
                        target="_blank"
                        rel="noopener noreferrer"
                        className='me-4 text-reset social-icons'>
                        <FontAwesomeIcon icon={faFacebook} size="2x" />
                    </a>

                    <div className="spacer"></div>

                    <a href="https://www.twitter.com/your-instagram-page"
                        target="_blank"
                        rel="noopener noreferrer"
                        className='me-4 text-reset social-icons'>
                        <FontAwesomeIcon icon={faTwitter} size="2x" />
                    </a>

                    <div className="spacer"></div>

                    <a href="https://www.google.com/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className='me-4 text-reset social-icons'>
                        <FontAwesomeIcon icon={faGoogle} size="2x" />
                    </a>

                    <div className="spacer"></div>

                    <a href="https://www.instagram.com/your-instagram-page"
                        target="_blank"
                        rel="noopener noreferrer"
                        className='me-4 text-reset social-icons'>
                        <FontAwesomeIcon icon={faInstagram} size="2x" />
                    </a>

                    <div className="spacer"></div>

                    <a href="https://www.linkedin.com/your-instagram-page"
                        target="_blank"
                        rel="noopener noreferrer"
                        className='me-4 text-reset social-icons'>
                        <FontAwesomeIcon icon={faLinkedin} size="2x" />
                    </a>

                    <div className="spacer"></div>

                    <a href="https://www.github.com/your-instagram-page"
                        target="_blank"
                        rel="noopener noreferrer"
                        className='me-4 text-reset social-icons'>
                        <FontAwesomeIcon icon={faGithub} size="2x" />
                    </a>
                </div>
            </section>

            <section style={{ color: 'white' }}>
                <MDBRow className='mt-3'>
                    <MDBCol md="3" lg="4" xl="3" className='mx-auto mb-4'>
                        <h6 className='text-uppercase fw-bold mb-4'>
                            <FontAwesomeIcon icon={faGlassCheers} className="me-3" />
                            SMART EVENT & WEDDING PLANNERS
                        </h6>
                        <p>
                            This project aims to develop a comprehensive wedding planning and event
                            website that offers users everything they need to plan and execute their
                            dream wedding.
                        </p>
                    </MDBCol>
                    <MDBCol md="4" lg="3" xl="3" className='mx-auto mb-md-0 mb-4'>
                        <h6 className='text-uppercase fw-bold mb-4'>Contact</h6>
                        <p>
                            <FontAwesomeIcon icon={faHome} className="me-2" />
                            E-8 Islamabad Pakistan
                        </p>
                        <p>
                            <FontAwesomeIcon icon={faEnvelope} className="me-2" />
                            smarte&wp@gmail.com
                        </p>
                        <p>
                            <FontAwesomeIcon icon={faPhone} className="me-2" />
                            + 92 3422832420
                        </p>
                        <p>
                            <FontAwesomeIcon icon={faPrint} className="me-2" />
                            + 92 3440104682
                        </p>
                    </MDBCol>
                </MDBRow>
            </section>

            <div className='text-center p-4' style={{ backgroundColor: 'rgba(0, 0, 0, 0.05)', color: 'white' }}>
                © 2021 Copyright:
                <a className='text-reset fw-bold' href='https://mdbootstrap.com/'>
                    smartplanners.com
                </a>
            </div>

        </MDBFooter></>
    );
}

export default Footer;
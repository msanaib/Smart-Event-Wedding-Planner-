import React, { useState, useEffect } from 'react';
import navimg from 'D:/fyp/src/images/wed2-1.jpg';
import img1 from 'D:/fyp/src/images/11222.jpg';
import img2 from 'D:/fyp/src/images/salonssss.jpg';
import img3 from 'D:/fyp/src/images/photo1.jpg';
import img4 from 'D:/fyp/src/images/good.jpg';
import menu from 'D:/fyp/src/images/menu.png';
import { BrowserRouter as Router, Route, Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faHome, faBowlFood, faPhotoFilm, faMusic, faBirthdayCake, faCut, faPaintBrush, faEnvelopeOpenText, faCar, faPaintRoller, faShoppingBag, faBridge, faHatCowboySide, faHatCowboy } from '@fortawesome/free-solid-svg-icons';
import { } from '@fortawesome/free-brands-svg-icons';
import 'bootstrap/dist/css/bootstrap.min.css';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isVendor, setIsVendor] = useState(false);
  const [isUser, setIsUser] = useState(false);

  useEffect(() => {
    // Check if user is authenticated
    const userIsAuthenticated = !!localStorage.getItem('jwtToken');
    setIsAuthenticated(userIsAuthenticated);

    const IsVendor = !!localStorage.getItem('vendorEmail');
    setIsVendor(IsVendor);

    // Check if the user is a customer
    const IsUser = !!localStorage.getItem('userEmail');
    setIsUser(IsUser);
  }, []);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const handleLogout = () => {
    // Handle logout logic
    setIsAuthenticated(false);
    setIsVendor(false);
    // Additional logic if needed
  };



  return (
    <>
      <nav className="navbar1">
        <h1 >SMART EVENT & WEDDING PLANNERS</h1>
        <ul className={`nav-list ${isOpen ? 'open' : ''}`}>
          <li className="nav-item">
            <Link to="#" className="nav-link">
              Home
            </Link>
          </li>
          <li className="nav-item">
            <Link to="#" className="nav-link">
              Services
            </Link>
            <ul className="dropdown-menu" style={{ whiteSpace: 'nowrap' }}>
              <li><Link to="/marquees" className="no-underline">
                <FontAwesomeIcon icon={faHome} size="1x" style={{ paddingRight: '36px', paddingLeft: '20px' }} />
                Marquees</Link></li>
              <li><Link to="/catering" class="no-underline" >
                <FontAwesomeIcon icon={faBowlFood} size="1x" style={{ paddingRight: '38px', paddingLeft: '20px' }} />
                Catering</Link></li>
              <li><Link to="/photographers" class="no-underline">
                <FontAwesomeIcon icon={faPhotoFilm} size="1x" style={{ paddingRight: '36px', paddingLeft: '20px' }} />
                Photographers</Link></li>
              <li><Link to="/henna" class="no-underline">
                <FontAwesomeIcon icon={faPaintBrush} size="1x" style={{ paddingRight: '36px', paddingLeft: '20px' }} />
                Henna Artist</Link></li>
              <li><Link to="/music" class="no-underline">
                <FontAwesomeIcon icon={faMusic} size="1x" style={{ paddingRight: '36px', paddingLeft: '20px' }} />
                Music DJs</Link></li>
              <li><Link to="/saloons" class="no-underline">
                <FontAwesomeIcon icon={faCut} size="1x" style={{ paddingRight: '36px', paddingLeft: '20px' }} />
                Salons</Link></li>
              <li><Link to="/carservice" class="no-underline">
                <FontAwesomeIcon icon={faCar} size="1x" style={{ paddingRight: '36px', paddingLeft: '20px' }} />
                Car Service</Link></li>
              <li><Link to="/cardecor" class="no-underline">
                <FontAwesomeIcon icon={faPaintRoller} size="1x" style={{ paddingRight: '36px', paddingLeft: '20px' }} />
                Car Decor</Link></li>
              <li><Link to="/cakensweets" class="no-underline">
                <FontAwesomeIcon icon={faBirthdayCake} size="1x" style={{ paddingRight: '36px', paddingLeft: '20px' }} />
                Cakes & Sweets</Link></li>
              <li><Link to="/wedcards" class="no-underline">
                <FontAwesomeIcon icon={faEnvelopeOpenText} size="1x" style={{ paddingRight: '36px', paddingLeft: '20px' }} />
                Wedding Cards</Link></li>

              <li><Link to="/florist" class="no-underline">
                <FontAwesomeIcon icon={faEnvelopeOpenText} size="1x" style={{ paddingRight: '36px', paddingLeft: '20px' }} />
                Florist</Link></li>
              <li><Link to="/houseclean" class="no-underline">
                <FontAwesomeIcon icon={faShoppingBag} size="1x" style={{ paddingRight: '36px', paddingLeft: '20px' }} />
                House Clean</Link></li>
            </ul>
          </li>
          <li className="nav-item">
            <Link to="/contact" className="nav-link">
              Contact Us
            </Link>
          </li>

          <li className="nav-item">
            <Link to="#" className="nav-link">
              Register
            </Link>
            <ul className="dropdown-menu" style={{ whiteSpace: 'nowrap' }}>
              <li><Link to="/registeruser" className="no-underline">
                <FontAwesomeIcon icon={faHatCowboySide} size="1x" style={{ paddingRight: '26px', paddingLeft: '20px' }} />
                Customer</Link></li>
              <li><Link to="/registervendor" class="no-underline" >
                <FontAwesomeIcon icon={faHatCowboy} size="1x" style={{ paddingRight: '26px', paddingLeft: '20px' }} />
                Vendor</Link>
              </li>
            </ul>
          </li>

          {isAuthenticated ? (
            <li className="nav-item">
              <Link to="/logout" onClick={handleLogout} className="nav-link" >Logout</Link>
            </li>
          ) : (
            <li className="nav-item">
              <Link to="#" className="nav-link">
                Login
              </Link>
              <ul className="dropdown-menu" style={{ whiteSpace: 'nowrap' }}>
                <li><Link to="/login" className="no-underline">
                  <FontAwesomeIcon icon={faHatCowboySide} size="1x" style={{ paddingRight: '26px', paddingLeft: '20px' }} />
                  Customer</Link></li>
                <li><Link to="/vendorlogin" class="no-underline" >
                  <FontAwesomeIcon icon={faHatCowboy} size="1x" style={{ paddingRight: '26px', paddingLeft: '20px' }} />
                  Vendor</Link>
                </li>
              </ul>
            </li>
          )}
          <li className="nav-item">
            <Link to="#" className="nav-link">
              Dashboard
            </Link>
            <ul className="dropdown-menu" style={{ whiteSpace: 'nowrap' }}>
              {!isAuthenticated && !isVendor && !isUser && (
                <li>
                  <Link to="/adminlogin" className="no-underline">
                    <FontAwesomeIcon icon={faHatCowboySide} size="1x" style={{ paddingRight: '16px', paddingLeft: '10px' }} />
                    Admin
                  </Link>
                </li>
              )}
              {isAuthenticated && isUser && (
                <li>
                  <Link to="/userdashboard" className="no-underline">
                    <FontAwesomeIcon icon={faHatCowboySide} size="1x" style={{ paddingRight: '16px', paddingLeft: '10px' }} />
                    Customer
                  </Link>
                </li>
              )}
              {isAuthenticated && isVendor && (
                <li>
                  <Link to="/vendordashboard" className="no-underline">
                    <FontAwesomeIcon icon={faHatCowboy} size="1x" style={{ paddingRight: '16px', paddingLeft: '10px' }} />
                    Vendor
                  </Link>
                </li>
              )}
            </ul>
          </li>



          <li className="nav-item">
            <Link to="/budgettracker" className="nav-link">
              Budget Tracker
            </Link>
          </li>


        </ul>



        <div className="bars" onClick={toggleMenu}>
          <img src={menu} alt="" className="bar" />
        </div>

        <div>
          <p className="describe" style={{ color: 'black' }}>Find the best photographers, bridal makeup, catering and marquees for your Special Occasion in Islamabad</p>
        </div>
        <div class="bg-service" >
          <div class="service-one">
            <img src={img1} alt="" />
            <div class="overlay">
              <div class="over-txt">
                <h4>
                  <Link to='/marquees' style={{ textDecoration: 'none', color: 'white' }}>
                    Wedding Halls
                  </Link>
                </h4>
              </div>
            </div>
          </div>
          <div class="service-one">
            <img src={img2} alt="" />
            <div class="overlay">
              <div class="over-txt">
                <h4><Link to='/saloons' style={{ textDecoration: 'none', color: 'white' }}>
                  salons
                </Link></h4>
              </div>
            </div>
          </div>
          <div class="service-one">
            <img src={img3} alt="" />
            <div class="overlay">
              <div class="over-txt">
                <h4><Link to='/photographers' style={{ textDecoration: 'none', color: 'white' }}>
                  Photographers
                </Link></h4>
              </div>
            </div>
          </div>

          <div class="service-one">
            <img src={img4} alt="" />
            <div class="overlay">
              <div class="over-txt">
                <h4><Link to='/catering' style={{ textDecoration: 'none', color: 'white' }}>
                  Catering
                </Link></h4>
              </div>
            </div>
          </div>
        </div>
      </nav>

      <div className="imgcontainer">
        <img src={navimg} alt="Background Image" />
        <div class="text-container">
          <p>The Right Place<br></br>To Meet Your<br></br>Soulmate</p>
        </div>
      </div>
    </>
  );
}

export default Navbar;

/*<li><Link to="/shopping" class="no-underline">
                <FontAwesomeIcon icon={faShoppingBag} size="1x" style={{ paddingRight: '36px', paddingLeft: '20px' }} />
                Shopping Suggest</Link></li>*/



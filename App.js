import React, { useState } from 'react';
import { BrowserRouter, Route, Routes, Outlet } from 'react-router-dom';
import { Navigate } from "react-router-dom";
import Footer from './footer';
import Navbar from './navbar';
import Time from './time';
import Login from './login';
import RegistrationUser from './registeruser';
import ContactUs from './contactus';
import BudgetTracker from './budgettracker';
import VendorDetail from './vendordetail';
import RegistrationVendor from './registervendor';
import VendorService from './vendorservice'; // Import the VendorService component
import Logout from './logout';
import AdminDashboard from './dashboard';
import AdminLogin from './adminlogin';
import VendorLogin from './vendorlogin';
import UpdateProfile from './updatedata';
import VendorDashboard from './vendordashboard';
import UserDashboard from './userdashboard';
import OrderDetail from './orderdetails';
import AddMenu from './addmenu';
import AddDeal from './adddeal';
import AddMarquee from './addmarquee';
import AddCake from './addcakes';
import AddPhoto from './addphoto';
import AddMusic from './addmusic';
import AddWedcards from './addwedcards';
import AddFlowers from './addflowers';
import AddHouseClean from './addhouseclean';
import AddSalonsMenu from './addsalonsmenu';
import AddSalonsDeal from './addsalonsdeal';
import AddCarDecor from './addcardecor';
import AddCarService from './addcarservice';
import Order from './order';
import AddPhotoPackage from './addphotopackage';
import AddHenna from './addhenna';

function App() {
  const [vendorService, setVendorService] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  return (
    <BrowserRouter>
      <div className="App">
        <Routes>
          <Route path="/" element={<Homepage />} />
          <Route path="/budgettracker" element={<BudgetTracker />} />
          <Route path='/contact' element={<ContactUs />} />
          <Route path="/login" element={<Login />} />
          <Route path="/vendorlogin" element={<VendorLogin />} />
          <Route path="/updatedata" element={<UpdateProfile />} />
          <Route path="/logout" element={<Logout />} />
          <Route path="/adminlogin" element={<AdminLogin />} />
          <Route path="/dashboard" element={<AdminDashboard />} />
          <Route path="/vendordashboard" element={<VendorDashboard />} />
          <Route path="/orderdetail" element={<OrderDetail />} />
          <Route path="/order" element={<Order />} />
          <Route path="/addmenu" element={<AddMenu />} />
          <Route path="/addsalonsmenu" element={<AddSalonsMenu />} />
          <Route path="/adddeal" element={<AddDeal />} />
          <Route path="/addsalonsdeal" element={<AddSalonsDeal />} />
          <Route path="/addmarquee" element={<AddMarquee />} />
          <Route path="/addcake" element={<AddCake />} />
          <Route path="/addcardecor" element={<AddCarDecor />} />
          <Route path="/addcarservice" element={<AddCarService />} />
          <Route path="/addphoto" element={<AddPhoto />} />
          <Route path="/addphotopackage" element={<AddPhotoPackage />} />
          <Route path="/addmusic" element={<AddMusic />} />
          <Route path="/addwedcards" element={<AddWedcards />} />
          <Route path="/addhenna" element={<AddHenna />} />
          <Route path="/addflowers" element={<AddFlowers />} />
          <Route path="/addhouseclean" element={<AddHouseClean />} />
          <Route path="/userdashboard" element={<UserDashboard />} />
          <Route path="/vendors/:id" element={<VendorDetail />} />
          <Route path="/registervendor" element={<RegistrationVendor setVendorService={setVendorService} />} />
          <Route path="/registeruser" element={<RegistrationUser />} />
          <Route path="/marquees" element={<VendorService service="Marquees" />} />
          <Route path="/catering" element={<VendorService service="Catering" />} />
          <Route path="/photographers" element={<VendorService service="Photographers" />} />
          <Route path='/henna' element={<VendorService service="Henna Artist" />} />
          <Route path='/music' element={<VendorService service="Music" />} />
          <Route path='/saloons' element={<VendorService service="Salons" />} />
          <Route path='/houseclean' element={<VendorService service="House Clean" />} />
          <Route path='/carservice' element={<VendorService service="Car Service" />} />
          <Route path='/cardecor' element={<VendorService service="Car Decor" />} />
          <Route path='/cakensweets' element={<VendorService service="Cakes & Sweets" />} />
          <Route path='/wedcards' element={<VendorService service="Wedding Cards" />} />
          <Route path='/shopping' element={<VendorService service="Shopping Suggest" />} />
          <Route path='/florist' element={<VendorService service="Florist" />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}


function Homepage() {
  return (
    <>
      <Navbar />
      <Time />
      <Footer />
      <Outlet />
    </>
  );
}

export default App;

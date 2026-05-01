import React from "react";
import { BrowserRouter as Router, Route, Link } from 'react-router-dom';
import myimage from 'D:/fyp/src/images/good.jpg';
const Pix = () => {
    return ( 
        <div class="image-container">
            <img src={myimage} alt="Image" class="img"></img>
            <div class="overlay"></div>
            </div>
    );
}
 
export default Pix;
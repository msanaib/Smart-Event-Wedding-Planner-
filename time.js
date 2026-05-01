import React from 'react';
import about1 from 'D:/fyp/src/images/about1.jpg';
import about2 from 'D:/fyp/src/images/about2.jpg';
import './time.css';
const Time = () => {
    return ( 
        <>
        <div class="bg-about" id="about">
        <div class="about-flex">
            <div class="about1">
                <div>
                    <img src={about1 } alt="" />
                </div>
            </div>

            <div class="about1">
                <div>
                    <img src={about2} alt="" />
                </div>
                <div class="about1-txt">
                    <h3>opening hours & <br /> appointments</h3>
                    <p>Opening Soon....</p>
                    <div class="txt-inside">
                        <section>Monday - friday</section>
                        <section>9.00am - 9.00pm</section>
                    </div>
                </div>
            </div>
        </div>
    </div>
        </>

     );
}
 
export default Time;
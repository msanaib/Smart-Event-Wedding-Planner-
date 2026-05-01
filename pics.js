import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChevronLeft, faChevronRight } from '@fortawesome/free-solid-svg-icons';
import './index.css';

const Pics = () => {
  const [num, setNum] = useState(0);

  const images = [
    require('./images/wed1.jpg'),
    require('./images/ww.jpg'),
    require('./images/wed.jpg'),
    require('./images/2.jpeg')
  ];
  

  const next = () => {
    setNum((prevNum) =>
    (prevNum + 1) % images.length);
  };

  const prev = () => {
    setNum((prevNum) =>
    (prevNum - 1 + images.length) % images.length);
  };

  return (
    <div className="slider">
      <div className="image-box">
        <img src={images[num]} className="slider-img" alt="Slider Image" />
        <div className="slider-overlay">
          <button className="slider-btn" onClick={prev}>
            <FontAwesomeIcon icon={faChevronLeft} />
          </button>
          <button className="slider-btn" onClick={next}>
            <FontAwesomeIcon icon={faChevronRight} />
          </button>
        </div>
      </div>
    </div>
  );

};

export default Pics;



// ...



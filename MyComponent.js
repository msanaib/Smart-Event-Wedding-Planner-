import React from 'react';
import backgroundImage from 'D:/fyp/src/images/bg.JPG';
import './index.css';

function MyComponent() {
  return (
    <div class="container">
      <img src={backgroundImage} class="media" alt="Image" />
    </div>
  );
}

export default MyComponent;

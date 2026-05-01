import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faStar as solidStar } from '@fortawesome/free-solid-svg-icons';
import { faStar as regularStar } from '@fortawesome/free-regular-svg-icons';

const StarRating = ({ rating, onRatingChange }) => {
  const [hoveredRating, setHoveredRating] = useState(0);

  const handleStarClick = (selectedRating) => {
    onRatingChange(selectedRating);
  };

  const handleStarHover = (hovered) => {
    setHoveredRating(hovered);
  };

  return (
    <div>
      {[1, 2, 3, 4, 5].map((star) => (
        <span
          key={star}
          className="star"
          onClick={() => handleStarClick(star)}
          onMouseEnter={() => handleStarHover(star)}
          onMouseLeave={() => handleStarHover(0)}
          style={{
            fontSize: '24px', // Adjust the font size to change star size
            cursor: 'pointer', // Add pointer cursor for better interaction
          }}
        >
          {star <= (hoveredRating || rating) ? <FontAwesomeIcon icon={solidStar} /> : <FontAwesomeIcon icon={regularStar} />}
        </span>
      ))}
    </div>
  );
};

export default StarRating;


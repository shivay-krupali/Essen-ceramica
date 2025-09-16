import React from 'react';
import Tiles from '../../assets/Tiles.jpg';
import Tiles2 from '../../assets/Tiles2.jpg';
import Tiles3 from '../../assets/Tiles3.jpg';
import Tiles4 from '../../assets/Tiles4.jpg';
import Tiles5 from '../../assets/Tiles5.jpg';
import Tiles6 from '../../assets/Tiles6.jpg';
import Tiles7 from '../../assets/Tiles7.jpg';
import Tiles8 from '../../assets/Tiles8.jpg';
import Tiles9 from '../../assets/Tiles9.jpg';
import Tiles10 from '../../assets/Tiles10.jpg';

// Reusable Image Slider Component
const ImageSlider = ({ images, direction = 'rightToLeft', duration = 30 }) => {
  const isLeftToRight = direction === 'leftToRight';

  return (
    <div className="work-area w-full overflow-hidden bg-white py-2">
      <div className="relative w-full flex items-center">
        {/* Infinite Scrolling Container */}
        <div
          className={`flex gap-2 whitespace-nowrap`}
          style={{
            animation: `${
              isLeftToRight ? 'scrollLeft' : 'scrollRight'
            } ${duration}s linear infinite`,
          }}
        >
          {/* Duplicate images to ensure seamless infinite loop */}
          {[...images, ...images].map((img, index) => (
            <div
              key={index}
              className="relative flex-shrink-0 
                w-[90vw] h-[40vh]   /* Mobile */
                sm:w-[80vw] sm:h-[50vh] /* Small screens */
                md:w-[60vw] md:h-[60vh] /* Medium screens */
                lg:w-[50vw] lg:h-[70vh] /* Large screens */
                overflow-hidden"
            >
              <img
                src={img}
                alt={`Slide ${index}`}
                className="w-full h-full object-cover transition duration-300 hover:opacity-50"
              />
              {/* Hover Effect */}
              <div className="absolute inset-0 bg-white opacity-0 hover:opacity-80 transition duration-300"></div>
            </div>
          ))}
        </div>
      </div>

      {/* Tailwind Keyframe Animations */}
      <style>
        {`
          @keyframes scrollRight {
            from { transform: translateX(0); }
            to { transform: translateX(-50%); }
          }
          
          @keyframes scrollLeft {
            from { transform: translateX(-50%); }
            to { transform: translateX(0); }
          }
        `}
      </style>
    </div>
  );
};

// Parent Component with Two Sliders
const BackgroundSlider = () => {
  const images = [
    Tiles,
    Tiles2,
    Tiles3,
    Tiles4,
    Tiles5,
    Tiles6,
    Tiles7,
    Tiles8,
    Tiles9,
    Tiles10,
  ];

  return (
    <div>
      {/* Right to Left Scrolling */}
      <ImageSlider images={images} direction="rightToLeft" duration={40} />

      {/* Left to Right Scrolling */}
      <ImageSlider images={images} direction="leftToRight" duration={40} />
    </div>
  );
};

export default BackgroundSlider;

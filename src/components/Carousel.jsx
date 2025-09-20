import { useEffect, useState } from "react";
import "./Carousel.css";

const Carousel = ({ listImg }) => {
    
  const [slideIndex, setSlideIndex] = useState(0)


  const showSlides = (n) => {
    if(slideIndex != n){
      return "none"
    }
  };
 
  useEffect(() => {
    // showSlides(slideIndex);
    const interval = setInterval(() => {
      setSlideIndex(prev => prev + 1) 
    }, 5000);
    if(slideIndex > 2 && slideIndex >= 0){
      setSlideIndex(0)
    }
    
    return () => clearInterval(interval);
  }, [slideIndex]);
  return (
    <>
      <div className="slideshow-container">
        {listImg.map((img, index) => (
            <div key={index} style={{display: showSlides(index)}} >
              
              <div className="absolute text-orange-600 pt-4 p-4">
                {img.id}/{listImg.length}
              </div>
              <img src={img.url} alt="img" style={{height: "250px"}} className="w-full"/>
            </div>
        ))}
      </div>

    </>
  );
};

export default Carousel;

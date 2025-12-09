import Carousel from 'react-bootstrap/Carousel';
import img1 from '../../images/Slider1.jpeg';
import img2 from '../../images/slider2.jpeg';
import img3 from '../../images/slider3.jpeg';
import AOS from "aos";
import "aos/dist/aos.css";
import React,{useEffect} from 'react';

function ImageSlider() {

    useEffect(() => {
        AOS.init({
      duration: 650,
      once: false,
    });
        }, []);

  return (
   <div className='container-fluid p-0 p-md-0' >
        <div className='Slider-section row'>
            <Carousel data-bs-theme="dark">
      <Carousel.Item>
        <img
          className="img-fluid"
          src={img1}
          alt="First slide"
        />
        <Carousel.Caption>
            <div data-aos="zoom-out-right">
                <h4>SWITZERLAND</h4>
          <h1>ZURICH</h1>
          <p>Arctic temperatures and several meters of snow<br></br>are no match for the natural impressions and cultural twist<br></br>
that will warm your soul while dog sledding in Greenland. </p>
            </div>
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item>
        <img
          className="img-fluid"
          src={img2}
          alt="Second slide"
        />
        <Carousel.Caption>
            <div data-aos="flip-up ">
                  <h4>FRANCE</h4>
          <h1>PARIS</h1>
          <p>Arctic temperatures and several meters of snow<br></br>are no match for the natural impressions and cultural twist<br></br>
that will warm your soul while dog sledding in Greenland. </p>
            </div>
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item>
        <img
          className="img-fluid"
          src={img3}
          alt="Second slide"
        />
        <Carousel.Caption>
          <div data-aos="fade-up-left">
            <h4>ITALY</h4>
          <h1>VENEZIA</h1>
          <p>Arctic temperatures and several meters of snow<br></br>are no match for the natural impressions and cultural twist<br></br>
that will warm your soul while dog sledding in Greenland. </p>
          </div>
        </Carousel.Caption>
      </Carousel.Item>
    </Carousel>
        </div>
   </div>
  );
}

export default ImageSlider;
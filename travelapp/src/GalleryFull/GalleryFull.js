import React,{useEffect} from 'react'
import img1 from '../images/parallaximage.jpeg';
import img2 from '../images/slider3.jpeg';
import img3 from '../images/slider2.jpeg';
import img4 from '../images/fullimage.png';
import Breadcrumb from 'react-bootstrap/Breadcrumb';


function GalleryFull() {
    useEffect(() => {
   const sliderContainer = document.querySelector('.slider-container')
const slideRight = document.querySelector('.right-slide')
const slideLeft = document.querySelector('.left-slide')
const upButton = document.querySelector('.up-button')
const downButton = document.querySelector('.down-button')
const slidesLength = slideRight.querySelectorAll('div').length

let activeSlideIndex = 0

slideLeft.style.top = `-${(slidesLength - 1) * 100}vh`

upButton.addEventListener('click', () => changeSlide('up'))
downButton.addEventListener('click', () => changeSlide('down'))

const changeSlide = (direction) => {
    const sliderHeight = sliderContainer.clientHeight
    if(direction === 'up') {
        activeSlideIndex++
        if(activeSlideIndex > slidesLength - 1) {
            activeSlideIndex = 0
        }
    } else if(direction === 'down') {
        activeSlideIndex--
        if(activeSlideIndex < 0) {
            activeSlideIndex = slidesLength - 1
        }
    }

    slideRight.style.transform = `translateY(-${activeSlideIndex * sliderHeight}px)`
    slideLeft.style.transform = `translateY(${activeSlideIndex * sliderHeight}px)`
}
    }, []);
  return (
    <div className="slider-container">
      <div className="left-slide">
        <div style={{ backgroundColor: "darkslategrey" }}>
           <Breadcrumb className='mb-5'>
      <Breadcrumb.Item href="/">Home</Breadcrumb.Item>
      <Breadcrumb.Item href="/Pages/GalleryFull">
        Pages
      </Breadcrumb.Item>
      <Breadcrumb.Item active>Gallery Full</Breadcrumb.Item>
    </Breadcrumb>
          <h1>Alph Switzerland</h1>
          <p>Donec id elit non mi porta gravida at eget metus. Fusce dapibus, tellus ac cursus commodo, tortor mauris condimentum nibh, ut fermentum massa justo sit amet risus.Lorem ipsum dolor sit amet, consectetur adipiscing elit
</p>
        </div>

        <div style={{ backgroundColor: "darkslategrey" }}>
           <Breadcrumb className='mb-5'>
      <Breadcrumb.Item href="/">Home</Breadcrumb.Item>
      <Breadcrumb.Item href="/Pages/GalleryFull">
        Pages
      </Breadcrumb.Item>
      <Breadcrumb.Item active>Gallery Full</Breadcrumb.Item>
    </Breadcrumb>
          <h1>Eiffel Tower Paris, France</h1>
          <p>Nulla vitae elit libero, a pharetra augue. Donec ullamcorper nulla non metus auctor fringilla. Donec id elit non mi porta gravida at eget metus. Fusce dapibus, tellus ac cursus commodo, tortor mauris condimentum nibh, ut fermentum massa
</p>
        </div>

        <div style={{ backgroundColor: "darkslategrey" }}>
           <Breadcrumb className='mb-5'>
      <Breadcrumb.Item href="/">Home</Breadcrumb.Item>
      <Breadcrumb.Item href="/Pages/GalleryFull">
        Pages
      </Breadcrumb.Item>
      <Breadcrumb.Item active>Gallery Full</Breadcrumb.Item>
    </Breadcrumb>
          <h1>Venezia Italy</h1>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Proin cursus, elit vitae fermentum hendrerit, neque erat fringilla nibh, vel sodales sem diam nec nunc. Donec mattis blandit metus ut volutpat.
</p>
        </div>

        <div style={{ backgroundColor: "darkslategrey" }}>
           <Breadcrumb className='mb-5'>
      <Breadcrumb.Item href="/">Home</Breadcrumb.Item>
      <Breadcrumb.Item href="/Pages/GalleryFull">
        Pages
      </Breadcrumb.Item>
      <Breadcrumb.Item active>Gallery Full</Breadcrumb.Item>
    </Breadcrumb>
          <h1>Grand Turkey, Istanbul</h1>
          <p>Lorem ipsum dosectetur adipisicing elit, sed do.Lorem ipsum dolor sit amet, consectetur Nulla fringilla purus at leo dignissim congue. Mauris elementum accumsan leo vel tempor. Sit amet cursus nisl aliquam. Aliquam et elit eu nunc rhoncus viverra quis at felis.
</p>
        </div>
      </div>

      <div className="right-slide">
        <div
          style={{
            backgroundImage:
              `url(${img1})`,
          }}
        ></div>

        <div
          style={{
            backgroundImage:
`url(${img2})`,          }}
        ></div>

        <div
          style={{
            backgroundImage:
`url(${img3})`,          }}
        ></div>

        <div
          style={{
            backgroundImage:
`url(${img4})`,          }}
        ></div>
      </div>

      <div className="action-buttons">
        <button className="down-button">
          ⬇️
        </button>

        <button className="up-button">
        ⬆️
        </button>
      </div>
    </div>

  );
}

export default GalleryFull
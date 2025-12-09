import React from 'react'
import TopHeader from '../home/TopHeader/TopHeader'
import img1 from '../images/fullimage.png';
import img3 from '../images/des1.jpg';
import Counter from '../home/CounterSection/Counter'
import FooterSection from '../home/FooterSection/FooterSection'
function Destination() {
  return (
    <div>
      <TopHeader></TopHeader>
      <div className='des-bg col-md-12' >
        <img alt='image' src={img1} className='img-fluid'></img>
        <div className='head-content col-md-12 text-center text-md-center'>
          <h1>Alph</h1>
          <h4>Switzerland</h4>
        </div>
      </div>
      <div className='container'>
        <div className='main-head mt-4 p-2 p-md-5'>
          <div className='mh-content col-md-12 text-center text-md-center'>
            <h2>Explore One of the world best
tourist attraction, paris, france</h2>
<p><span>Experiences 8 days exciting trip.</span></p>
<p>dolore magna aliquam erat volutpat. Ut wisi enim ad minim veniam, quis nostrud exerci tation ullamcorper suscipit lobortis nisl ut aliquip ex ea commodo consequat. Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy nibh euismod tincidunt ut laoreet dolore magna aliquam erat volutpat. Ut wisi enim ad minim veniam, quis nostrud exerci tation ulla.Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy nibh euismod tincidunt ut laoreet dolore magna aliquam erat volutpat</p>
          </div>
        </div>
      </div>
      <div className='container-fluid xmas-sec'>
        <div className='xmas-content'>
          <h1>Sip hot chocolate at alpine markets filled with<br></br> handcrafted gifts, music, and winter aromas</h1>
        </div>
      </div>
      <div className='container'>
        <div className='main-2 mt-4 p-2 p-md-5'>
          <h1>Experience serene alpine beauty across Switzerland’s stunning landscapes.</h1>
          <p>Sed do.Lorem ipsum dolor sit amet, consectetur Nulla fringilla purus Lorem ipsum dosectetur adipisicing elit at leo dignissim congue. Mauris elementum accumsan leo vel tempor. Aliquam et elit eu nunc rhoncus viverra quis at felis et netus et malesuada fames ac turpis egestas. Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes
</p>
        </div>
      </div>
      <div className='main-end'>
         <img alt='image' src={img3} className='img-fluid'></img>
        <div className='main-end-content p-2 p-md-5 mt-3 mt-md-0'>
          <h2>Swiss Alpine Escape</h2>
          <p>Experience breathtaking mountain ranges, crystal-clear lakes, and peaceful alpine landscapes.
Enjoy charming villages, scenic trails, and adventurous outdoor experiences.
Perfect for travelers seeking nature, relaxation, and unforgettable Swiss beauty.</p>
        </div>
      </div>
      <div className='container alph-video'>
        <iframe width="560" height="315" src="https://www.youtube.com/embed/s50-ontKguQ?si=oMhLKdywAxYKfYB8" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
      </div>
      <Counter></Counter>
      <FooterSection></FooterSection>
    </div>
  )
}

export default Destination
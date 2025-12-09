import React from 'react'
import TopHeader from '../home/TopHeader/TopHeader'
import Breadcrumb from 'react-bootstrap/Breadcrumb';
import TourInfo from './TourInfo';
import FooterSection from '../home/FooterSection/FooterSection';

function SingleTour() {
  return (
    <div>
      <TopHeader></TopHeader>
      <div className='container-fluid mx-0 px-0'>
        <div className='single-tour'>
          <div className='single-tour-head'>
            <h3>Slovenia, Hungary, Czech</h3>
            <h1>East Europe</h1>
              <Breadcrumb>
      <Breadcrumb.Item href="/">Home</Breadcrumb.Item>
      <Breadcrumb.Item href="https://getbootstrap.com/docs/4.0/components/breadcrumb/" active>
        Single Tour
      </Breadcrumb.Item>
    </Breadcrumb>
          </div>
        </div>
      </div>
      <div className='container'>
        <div className='trip-plan row justify-content-evenly text-center align-items-center p-5'>
          <div className='col-md-2 ticket-info'>
            <p>Date</p>
            <h3>10 dec-27dec</h3>
          </div>
          <div className='col-md-2 ticket-info'>
            <p>Duration</p>
            <h3>10 Days</h3>
          </div>
          <div className='col-md-2 ticket-info'>
            <p>Price</p>
            <h3>$500<span><del>$700</del></span></h3>
          </div>
          <div className='col-md-2 ticket-info'>
            <p>Availability</p>
            <h3>27</h3>
          </div>
          <div className='buttons col-md-3 p-0 p-md-0'>
  <button class="test2">Book Now</button>              
          </div>
        </div>
      </div>
        <hr></hr>
      <TourInfo></TourInfo> 
      <FooterSection></FooterSection>
    </div>
  )
}

export default SingleTour
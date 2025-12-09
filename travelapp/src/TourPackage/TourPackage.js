import React from 'react'
import img1 from '../images/parallaximage.jpeg'
import Breadcrumb from 'react-bootstrap/Breadcrumb';
import TopHeader from '../home/TopHeader/TopHeader';
import TourPackageInfo from './TourPackageInfo';
import FooterSection from '../home/FooterSection/FooterSection'

function ClassicFull() {
  return (
    <div>
    <TopHeader></TopHeader>
    <div className='container-fluid tourpackage'>
      <div className='Classic-content'>
        <h2>TOUR Package</h2>
         <Breadcrumb>
      <Breadcrumb.Item href="/">HOME</Breadcrumb.Item>
      <Breadcrumb.Item active>
        TOUR Package
      </Breadcrumb.Item>
 </Breadcrumb>
      </div>
    </div>
    <TourPackageInfo></TourPackageInfo>
    <FooterSection></FooterSection>
    </div>
  )
}

export default ClassicFull
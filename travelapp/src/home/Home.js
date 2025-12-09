import React from 'react'
import TopHeader from './TopHeader/TopHeader'
import ImageSlider from './ImageSlider/ImageSlider'
import SmallLogin from './SmallLogin/SmallLogin'
import TravelPlace from './TravelPlace/TravelPlace'
import ParallaxSection from './Parallax/ParallaxSection'
import Counter from './CounterSection/Counter'
import FooterSection from './FooterSection/FooterSection'
function Home() {
  return (
    <div>
        <TopHeader></TopHeader>
        <ImageSlider></ImageSlider>
        <SmallLogin></SmallLogin>
        <TravelPlace></TravelPlace>
        <ParallaxSection></ParallaxSection>
        <Counter></Counter>
        <FooterSection></FooterSection>
    </div>
  )
}

export default Home
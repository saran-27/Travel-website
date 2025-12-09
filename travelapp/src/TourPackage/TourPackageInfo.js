import React from 'react'
import img1 from '../images/tp2.jpeg';
import img2 from '../images/tp1.jpeg';
import img3 from '../images/tp5.jpeg';
import img4 from '../images/tp3.jpeg';
import img5 from '../images/tp4.jpeg';
import img6 from '../images/tp6.jpeg';



function TourPackageInfo() {
    const TravelImage=[
    {img:img1,tittle:'spain',detail:'Grand Spain',days:'9 days',price:'$200',hotel:' 4-5 Stars Hotel for all trips',detail1:' Sail the biggest lake of Turkey',detail2:' Chill out on historical town and city',detail3:'100% Satisfaction guarantee'},
    {img:img2,tittle:'turkey',detail:'grand turkey',days:'10 days',price:'$300',hotel:' 4-5 Stars Hotel for all trips',detail1:' Sail the biggest lake of Turkey',detail2:' Chill out on historical town and city',detail3:'100% Satisfaction guarantee'},
    {img:img3,tittle:'england,scotland,wales',detail:'uk trip',days:'5 days',price:'$4000',hotel:' 4-5 Stars Hotel for all trips',detail1:' Sail the biggest lake of Turkey',detail2:' Chill out on historical town and city',detail3:'100% Satisfaction guarantee'},
    {img:img4,tittle:'switzerland',detail:' grand switzerland',days:'5 days',price:'$800',hotel:' 4-5 Stars Hotel for all trips',detail1:' Sail the biggest lake of Turkey',detail2:' Chill out on historical town and city',detail3:'100% Satisfaction guarantee'},
    {img:img5,tittle:'italy',detail:'australia is country',days:'6 days',price:'$600',hotel:' 4-5 Stars Hotel for all trips',detail1:' Sail the biggest lake of Turkey',detail2:' Chill out on historical town and city',detail3:'100% Satisfaction guarantee'},
    {img:img6,tittle:'slovenia,hungary,czech',detail:'europe trip',days:'12 days',price:'$2200',hotel:' 4-5 Stars Hotel for all trips',detail1:' Sail the biggest lake of Turkey',detail2:' Chill out on historical town and city',detail3:'100% Satisfaction guarantee'},

  ]
  return (
    <div className='container-fluid mt-2 mt-md-2 px-0 px-md-2'>
        <div className='tour-package row'>
            {TravelImage.map((item) =>(
            <div className='tour-img col-md-4 px-0' key={item.id}>
                <img src={item.img} alt='tour-images'></img>
     <div className='tour-pack'>
                   <div className="tour-content row ">
    <div className='col-6 col-md-6 p-0 text-start'><h1>{item.tittle}</h1>
    <p>{item.detail}</p>
    </div>
    <div className='col-6 col-md-6 p-0 text-end'><h5>{item.days}</h5>
    <h4>{item.price}</h4></div>
  </div>
  <div>
    <ul className='tour-pack-info'>
        <li><i class="fa fa-map-pin">{item.hotel}</i></li>
        <li><i class="fa fa-map-pin"></i>{item.detail1}</li>
        <li><i class="fa fa-map-pin"></i>{item.detail2}</li>
        <li><i class="fa fa-map-pin"></i>{item.detail3}</li>
    </ul>
  </div>
     </div>
            </div>
            
            ))}
        </div>
    </div>
  )
}

export default TourPackageInfo
import React from 'react'
import img1 from '../../images/tp2.jpeg';
import img2 from '../../images/tp1.jpeg';
import img3 from '../../images/tp5.jpeg';
import img4 from '../../images/tp3.jpeg';
import img5 from '../../images/tp4.jpeg';
import img6 from '../../images/tp6.jpeg';

function TravelPlace() {

  const TravelImage=[
    {img:img1,tittle:'spain',detail:'grand india',days:'9 days',price:'$200'},
    {img:img2,tittle:'turkey',detail:'grand turkey',days:'10 days',price:'$300'},
    {img:img3,tittle:'england,scotland,wales',detail:'uk trip',days:'5 days',price:'$4000'},
    {img:img4,tittle:'switzerland',detail:' grand switzerland',days:'5 days',price:'$800'},
    {img:img5,tittle:'italy',detail:'australia is country',days:'6 days',price:'$600'},
    {img:img6,tittle:'slovenia,hungary,czech',detail:'europe trip',days:'12 days',price:'$2200'},

  ]
  return (
    <div className='container-full section-2'>
        <div className='section-2-head'>
            <div className='Best-place'>
                <h2>best offers</h2>
                <p>Check out our best promotion tours</p>
            </div>
        </div>
        <div class="container-fluid section-3 row">
        {TravelImage.map((item) =>(
      <div className='col-md-4 travel-image mt-2 mt-md-0' key={item.id}>       
   <img src={item.img} alt="Notebook" />
  <div className="content text-start text-md-start   align-items-center">
    <div className='col-md-6 ps-2'><h1>{item.tittle}</h1>
    <p>{item.detail}</p></div>
    <div className='col-md-6 pe-2'><h5>{item.days}</h5>
    <h4>{item.price}</h4></div>
  </div>
 </div>
        ))}

</div>
    </div>


  )
}

export default TravelPlace
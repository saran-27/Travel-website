import React from 'react'

function SmallLogin() {
  return (
    <div className='section'>
        <div className='container section-1 '>
            <div className='row justify-content-center align-items-center gap-2 gap-md-5'>
                <div className='city col-md-2 p-0 p-md-0'>
                    <label for="city">destination</label>
                    <br></br>
                    <input type="text" id="city" name="city" placeholder='Enter city name' />                
                </div>
                <div className='date col-md-3 p-0 p-md-0 row'>
                    <label for="date"className='px-0 px-md-2'>date</label>
                    <br></br>
                    <div className='start_end_date col-md-6 px-0 px-md-2'>
                        <input type="text" id="date" name="city" placeholder='Departure'onFocus={(e) => (e.target.type = "date")} />
                     </div>
                     <div className='start_end_date  col-md-6 px-0 px-md-2'>
                        <input type="text" id="date" name="city" placeholder='Arrival' onFocus={(e) => (e.target.type = "date")} />
                     </div>
                     </div>
                <div className='city col-md-2 p-0 p-md-0'>
                    <label for="date">MAX Budgets</label>
                    <br></br>
                    <input type="text" id="city" name="city" placeholder='USD EX.100' />                 
                </div>
                <div className='buttons col-md-3 p-0 p-md-0'>
  <button class="test2">Book Now</button>              
                </div>
                <hr></hr>
            </div>
        </div>
    </div>
  )
}

export default SmallLogin
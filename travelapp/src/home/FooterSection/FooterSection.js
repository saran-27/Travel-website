import React from 'react'

function FooterSection() {
  return (
    <div className='container-full'>
        <div className='Footer-section'>
            <div className='footer row justify-content-center align-items-center'>
                <div className='foot-1 col-md-4 text-center text-md-center'>
                    <h2>TripWagon</h2>
                    <p>A Powerful & Beautiful Multi-Purpose WordPress theme with tons of advanced features.</p>
                </div>
                <div className='foot-1 col-md-4 text-left text-md-center'>
                    <h4>Contact Info</h4>
                    <ul className='ps-0 info mt-3'>
                        <li><i class="fa fa-map"></i>732/21 Second Street, Manchester, King Street, Kingston United Kingdom</li>
                        <li><i class="fa fa-mobile"></i>323-678-567</li>
                        <li><i class="fa fa-envelope"></i>info@TripWagon.com</li>
                    </ul>
                </div>
                 <div className='foot-1 col-md-4 text-center text-md-center'>
                    <h3>Recent Posts</h3>
                    <ul className='ps-0 places'>
                        <li><a href='#'></a>maldives</li>
                         <li><a href='#'></a>thailand</li>
                          <li><a href='#'></a>Australia</li>
                           <li><a href='#'></a>Japan</li>
                            <li><a href='#'></a>Switzerland</li>
                             <li><a href='#'></a>France</li>
                              <li><a href='#'></a>Greece</li>
                    </ul>
                </div>
            </div>
        </div>
    </div>
  )
}

export default FooterSection
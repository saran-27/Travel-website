import React from 'react'

function TourInfo() {
    const TourProgram=[{
        day:"Day 1-2",
        place:"Budapest, Bratislava",
        details:'Nam liber tempor cum soluta nobis eleifend option congue nihil imperdiet doming id quod mazim placerat facer possim assum. Typi non habent claritatem insitam; est usus legentis in iis qui facit eorum claritatem.'},
       { day:"Day 2-3",
        place:"Munich, Vienna",
        details:'Nam liber tempor cum soluta nobis eleifend option congue nihil imperdiet doming id quod mazim placerat facer possim assum. Typi non habent claritatem insitam; est usus legentis in iis qui facit eorum claritatem.',},
         { day:"Day 4-7",
        place:"Hallstat, Salzburg, Munich",
        details:'Nam liber tempor cum soluta nobis eleifend option congue nihil imperdiet doming id quod mazim placerat facer possim assum. Typi non habent claritatem insitam; est usus legentis in iis qui facit eorum claritatem.',},
         { day:"Day 7-9",
        place:"Cesky Krumlov, Hallstat",
        details:'Nam liber tempor cum soluta nobis eleifend option congue nihil imperdiet doming id quod mazim placerat facer possim assum. Typi non habent claritatem insitam; est usus legentis in iis qui facit eorum claritatem.',}

    ]
  return (
    <div className='container program-planner'>
        <div className='info-head col-md-12'>
            <h2>East Europe Most Romantic Trip<br></br><span>Experiences 9 days romantic trip.</span></h2>
        </div>
        <div className='info-sec-1 col-md-12'>
            <p>dolore magna aliquam erat volutpat. Ut wisi enim ad minim veniam, quis nostrud exerci tation ullamcorper suscipit lobortis nisl ut aliquip ex ea commodo consequat. Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy nibh euismod tincidunt ut laoreet dolore magna aliquam erat volutpat. Ut wisi enim ad minim veniam, quis nostrud exerci tation ulla.Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy nibh euismod tincidunt ut laoreet dolore magna aliquam erat volutpat.

Ut wisi enim ad minim veniam, quis nostrud exerci tation ullamcorper suscipit lobortis nisl ut aliquip ex ea commodo consequat. Duis autem vel eum iriure dolor in hendrerit in vulputate velit esse molestie consequat, vel illum dolore eu feugiat nulla facilisis at vero eros et accumsan et iusto odio dignissim qui blandit praesent luptatum zzril delenit augue duis dolore te feugait nulla</p>
       <iframe className='tour-video' src="https://www.youtube.com/embed/DbtpsIYOU4U?si=kI5G295GvH_or6_N" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
        </div>
        <div className='tour-program'>
            <div className='program-head mt-5 mb-4 mb-md-0'>
                <h1>Tour Program<br></br><span>Experience World Class 5 Stars Hotels</span></h1>
                
            </div>
            {TourProgram.map((plan,index)=>(
                
            <div className='program-plan' key={index}>
                <h5>{plan.day}</h5>
                <h4>{plan.place}</h4>
                <p>{plan.details}</p>
            </div>
                
                ))}
            
        </div>
    </div>
  )
}

export default TourInfo
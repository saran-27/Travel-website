import React from "react";
import './Style.css';
import { NavLink, Link } from "react-router-dom";
import img from '../../images/tour-guide.png'
import img1 from '../../images/travel-luggage.png'

function TopHeader() {
  return (
    <>
      <header>
        <div className="container topheader-section">
          <input type="checkbox" name="check" id="check" />

          <div className="logo-container ">
            <h3 className="logo mt-2">
              <Link to="/" className="logo-Link"/>
              Trip<span><img src={img1} alt="travel-logo" className="travel-img"></img>Wagon</span>
            </h3>
          </div>

          <div className="nav-btn">
            <div className="nav-links">
              <ul>
                <li className="nav-link" style={{ "--i": ".6s" }}>
                  <NavLink to="/">Home</NavLink>
                </li>

                <li className="nav-link" style={{ "--i": ".85s" }}>
                  <NavLink to="/Tours/TourPackage">
                    Tours <img src={img} alt="tour-guide" className="tour-guid"></img>
                  </NavLink>

                  <div className="dropdown">
                    <ul>
                      <li className="dropdown-link">
                  <NavLink to="/Tours/TourPackage">Tour Package</NavLink>
                      </li>
                      <li className="dropdown-link">
                  <NavLink to="/Tours/SingleTour">Single Tour</NavLink>
                      </li>
                      <div className="arrow"></div>
                    </ul>
                  </div>
                </li>

                <li className="nav-link" style={{ "--i": "1.1s" }}>
                   <NavLink to="/Pages/GalleryFull">
                    Pages <img src={img} alt="tour-guide" className="tour-guid"></img>
                  </NavLink>

                  <div className="dropdown">
                    <ul>
                      <li className="dropdown-link">
                  <NavLink to="/Pages/GalleryFull">Gallery Full</NavLink>
                      </li>
                      <li className="dropdown-link">
                  <NavLink to="/Pages/Destination">Destination</NavLink>
                      </li>

                      <div className="arrow"></div>
                    </ul>
                  </div>
                </li>
              </ul>
            </div>

            <div className="log-sign" style={{ "--i": "1.8s" }}>
 <NavLink to="/login" className="btn transparent">
              Log in
            </NavLink>
               <NavLink to="/login" className="btn transparent">
            Sign up
            </NavLink>
            </div>
          </div>

          <div className="hamburger-menu-container">
            <div className="hamburger-menu">
              <div></div>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}

export default TopHeader;

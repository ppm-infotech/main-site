import React, { useState, useEffect } from 'react';
import { Link, NavLink, useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from "../context/AuthContext";
import ApplyModal from "./ApplyModal";

import "../styles/header.css";

import ButtonComponent from './button.js';
import Sidebar from './Sidebar.js';
function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const [showApply, setShowApply] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  // Opens the popup when the route guard sends a logged-out user to /?register=1
  useEffect(() => {
    if (searchParams.get("register") === "1") {
      setShowApply(true);
      setSearchParams({}, { replace: true }); // clean the URL
    }
  }, [searchParams, setSearchParams]);

  const handleApplyClick = (e) => {
    e.preventDefault();
    if (user) {
      navigate("/apply-job/register"); // already logged in, go straight there
    } else {
      setShowApply(true); // otherwise open the popup
    }
  };

  return (
    <>
      <header className="header">
        <div className='container header-wraper'>

          <div className='row action-bar py-2'>
            <div className='col-lg-6 col-md-6 col-12 left-action-bar'>
              Are you ready to work with us?
              <Link
                to="/apply-job/register"
                onClick={handleApplyClick}
                className="top-contact ms-2"
                style={{ color: "#6610f2" }}
              >
                Apply for Job →
              </Link>
              {user && (
                <button
                  type="button"
                  className="btn btn-link p-0 ms-3"
                  onClick={async () => { await logout(); navigate("/"); }}
                >
                  Logout
                </button>
              )}

            </div>

            <div className='col-lg-6 col-md-6 col-12 rgt-action-bar text-end'>
              <a href="mailto:info@ppminfotech.com" className="me-4">
                <i className="fa-solid fa-envelope"></i> info@ppminfotech.com
              </a>
              <a href="tel:+917605913863" className="">
                <i className="fa-solid fa-envelope"></i> +91  76059 13863
              </a>
            </div>
          </div>

          <nav className='navbar-sec navbar navbar-expand-lg navbar-light px-4 py-3 justify-content-between align-items-center'>

            {/* logo  */}
            <Link className="navbar-brand" to="/">
              <img src='/media/images/ppm infotech svg.svg' alt='header-logo' loading="lazy" />
            </Link>

            {/* Menu  */}
            <div className='menu-holder'>
              {/* Toggle Button  */}
              <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarMenu">
                <span className="navbar-toggler-icon"></span>
              </button>


              {/* Menu   */}
              <div className="collapse navbar-collapse " id="navbarMenu">
                <ul className="navbar-nav mx-auto">
                  <li className="nav-item"><NavLink to="/" end className="nav-link">Home</NavLink></li>
                  <li className="nav-item"><NavLink to="/about" className="nav-link">About</NavLink></li>
                  <li className="nav-item"><NavLink to="/project" className="nav-link">Project</NavLink></li>
                  <li className="nav-item"><NavLink to="/service" className="nav-link" >Services</NavLink></li>
                  <li className="nav-item dropdown ppm-menu-drpdn">
                    <span
                      className="nav-link dropdown-toggle"
                      role="button"
                      data-bs-toggle="dropdown"
                      aria-expanded="false"
                    >
                      Training
                    </span>

                    <ul className="dropdown-menu">
                      <li>
                        <a
                          className="dropdown-item"
                          href="https://ppminfotech.com/fullstack-development-course/"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          FullStack Development
                        </a>
                      </li>

                      <li>
                        <a
                          className="dropdown-item"
                          href="https://ppminfotech.com/digital-marketing-course/"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Digital Marketing
                        </a>
                      </li>

                      {/* <li>
                        <a
                          className="dropdown-item"
                          href="https://ppminfotech.com/web-design-course/"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Web Designing
                        </a>
                      </li> */}

                      <li>
                        <a
                          className="dropdown-item"
                          href="https://ppminfotech.com/python-fullstack-course/"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Python FullStack Development
                        </a>
                      </li>

                      <li>
                        <a
                          className="dropdown-item"
                          href="https://ppminfotech.com/data-science-course/"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Data Science
                        </a>
                      </li>

                      <li>
                        <a
                          className="dropdown-item"
                          href="https://ppminfotech.com/ai-ml-course/"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          AI & ML
                        </a>
                      </li>

                    </ul>
                  </li>
                  <li className="nav-item"><NavLink to="/contact" className="nav-link">Contact</NavLink></li>
                </ul>
              </div>
            </div>

            {/* Right Side Button  */}
            <div className='nav-right-btn-sec d-flex justify-content-end align-items-center'>
              {/* button || sidebar */}
              <ButtonComponent name="Book a Meeting" path="/contact" className="header-btn" />

              {/* sidebar menu buttom  */}
              <button id="sidebar-menu-btn" className="sidebar-menu-btn ms-3 " onClick={() => setIsOpen(true)}>
                <img className="menu-dark" src="/media/icons/menu-dark-icon.png" alt="Menu-icon" loading="lazy" />
                <img className="menu-light" src="/media/icons/menu-light-icon.png" alt="Menu-icon" loading="lazy" />
              </button>

            </div>
          </nav>
        </div>

        <Sidebar isOpen={isOpen} setIsOpen={setIsOpen} />

      </header>
      <ApplyModal show={showApply} onClose={() => setShowApply(false)} />
    </>

  )
}


export default Header;
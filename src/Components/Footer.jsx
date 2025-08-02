import React from 'react'
import { NavLink } from 'react-router-dom'

const Footer = () => {
  return (
    <>
          <footer>
      <div class="container">
        <div class="row gy-4">
          <div class="col-lg-4">
            <div class="footer-logo">
               <NavLink className="navbar-brand" to="/">
              DUBAI NAUKRI.COM
            </NavLink>
            </div>
          </div>
          <div class="col-lg-4">
            <div class="footer-social">
              <div class="social-link" title="Facebook"><i class="fa-brands fa-facebook-f"></i></div>
              <div class="social-link" title="Twitter"><i class="fa-brands fa-x-twitter"></i></div>

              <div class="social-link" title="Linkedin"><i class="fa-brands fa-linkedin-in"></i></div>
              <div class="social-link" title="Youtube"><i class="fa-brands fa-youtube"></i></div>
            </div>
          </div>
          <div class="col-lg-4">
            <div class="copyright text-center pt-2">
              <p><i class="ri-copyright-line"></i> All Copyright 2024 by Dubai_Naukri.com</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
    </>
  )
}

export default Footer

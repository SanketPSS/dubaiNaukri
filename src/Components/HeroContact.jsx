import React from 'react'
import MainHeading from './MainHeading'

const HeroContact = () => {
  return (
    <>
        <section className="section hero hero-contact">
      <div className="container position-relative">
        <div className="row gy-5">
          <div className="col-lg-6" data-aos="fade-right">
            <div className="hero-contact-left">
              <h5 className="text-white pb-4">Contact us</h5>
                 <MainHeading heading="Get In Touch" className="text-white"/>
              <p className="text-white py-4 contact-p">Unleash your business potential with digital transformation. We engineer for success, efficiency and growth.</p>
              <div className="contact-info d-flex gap-4">
                <p>
                  <a href="tel: +91 9846337263"><i className="ri-phone-line me-2"></i>+91 9846337263</a>
                </p>
                <p>
                  <a href="mailto:info@dubai_naukri.com"><i className="fa-regular fa-envelope me-2"></i>info@dubai_naukri.com</a>
                </p>
              </div>
            </div>
          </div>
   <div className="col-lg-6" data-aos="fade-left">
            <div className="contact-form p-4">
              <h3>Send us a message</h3>

    <form action="#">
      <div className="my-3">
        <label htmlFor="exampleFormControlInput1" className="form-label">First name:</label>
        <input type="email" className="form-control" id="exampleFormControlInput1" />
      </div>
      <div className="mb-3">
        <label htmlFor="exampleFormControlInput1" className="form-label">Last name:</label>
        <input type="email" className="form-control" id="exampleFormControlInput1" />
      </div>
      <div className="mb-3">
        <label htmlFor="exampleFormControlInput1" className="form-label">Your work email:</label>
        <input type="email" className="form-control" id="exampleFormControlInput1" />
      </div>
      <div className="mb-3">
        <label htmlFor="exampleFormControlTextarea1" className="form-label">Your message:</label>
        <textarea className="form-control" id="exampleFormControlTextarea1" rows="3"></textarea>
      </div>
      <div className="form-check">
        <input className="form-check-input" type="checkbox" value="" id="flexCheckDefault" />
        <label className="form-check-label" htmlFor="flexCheckDefault"> I have read and agree to the <a href="#">Privacy Policy</a> and <a href="#">Terms & Conditions</a>. </label>
      </div>
      <button className="mt-3 btn-2">Send message</button>
    </form>

            </div>
          </div>
        </div>
      </div>
    </section>

    </>
  )
}

export default HeroContact

import React from 'react'
import MainHeading from './MainHeading'

const Map = () => {
  return (
    <>
        <section className="section map-blank"></section>
        {/* Map section  */}
    <section className="section map-sec">
      <div className="container pt-5">
        <div className="row gy-5">
          <div className="col-lg-8" data-aos="fade-right">
            <div className="map-left">
              <iframe
                src={"https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7220.340144553105!2d55.27486302123098!3d25.197486450600266!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f6828c2200def%3A0x7da08b05554a5ee0!2sAddress%20Downtown!5e0!3m2!1sen!2sin!4v1731567787407!5m2!1sen!2sin"}
                style={{border: "0"}}
                allowfullscreen=""
                loading="lazy"
                referrerpolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
          <div className="col-lg-4" data-aos="fade-left">
            <div className="map-right">
              <h6 className="fw-bolder">Company info</h6>
              <MainHeading className="py-4" heading="Dubai Naukri.com"/>
              <p className="pb-3">Address</p>
              <a hrefFor="mailto:info@dubai_naukri.com" className="fw-medium">info@dubai_naukri.com</a> <br/>
              <a hrefFor="tel: +91 9846337263" className="fw-medium">+91 973346627</a>
            </div>
          </div>
        </div>
      </div>
    </section>
    </>
  )
}

export default Map

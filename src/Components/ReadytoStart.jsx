import React from 'react'
import MainHeading from './MainHeading'
import GlobalButton from './GlobalButton'

const ReadytoStart = () => {
  return (
    <>
       <section className="section ready-to-start">
      <div className="container">
        <MainHeading heading="Ready to Start Your Dream Career in Dubai?" animation="fade-up" className="mb-4"/>
        <GlobalButton btnText="Get A Job Guide" animate="fade-up"/>
        {/* <button className="nav-btn mt-4" data-aos="fade-up"><i className="fa-regular fa-envelope me-2"></i>Get A Job Guide</button> */}
      </div>
    </section>
    </>
  )
}

export default ReadytoStart

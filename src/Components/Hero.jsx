import MainHeading from './MainHeading'
const Hero = ({title}) => {

  return (
    <>
       <section className="hero hero-about">
      <div className="container">
        <div className="row gy-3">
          <div className="col-lg-8" data-aos="fade-right">
            <div className="hero-about-left">
              <h6 className="text-white pb-2">{title}</h6>
                <MainHeading heading="Your Trusted Partner for Jobs in Dubai"/>
            </div>
          </div>
          <div className="col-lg-4" data-aos="fade-left">
            <div>
              <img src={"/Images/Home/dubai-towers.png"} alt="Dubai Towers" className="img-fluid" loading="lazy" />
            </div>
          </div>
        </div>
      </div>
    </section>
    </>
  )
}

export default Hero

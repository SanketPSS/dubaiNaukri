import CountUp from "react-countup"
import SubHeading from "./SubHeading"
import MainHeading from "./MainHeading"

const WhoWeAre = () => {
  return (
    <>
        <section className="section who-we-are">
      <div className="container">
        <div className="row">
          <div className="col-lg-6">
            <div>
              <SubHeading title="WHO WE ARE"/>
              <MainHeading heading="Navigating Dubai’s Job Market with You" animation="fade-up"/>
              <div className="pe-2 pt-2">
                <p  data-aos="fade-up">
                  I have dedicated my career to bridging the gap between talent and opportunity.The idea behind dubai naukri is to bridge that gap. I specialize in helping individuals secure rewarding
                  positions in Dubai while enabling businesses to identify and recruit top talent. Having worked across diverse sectors such as banking, real estate, sales, and business development, I
                  possess a deep understanding of market dynamics and recruitment needs within the Middle East.
                </p>

                <p className="py-2"  data-aos="fade-up">
                  My expertise lies in connecting job seekers with the right opportunities while ensuring that employers find skilled professionals who align with their organizational goals. I am
                  passionate about facilitating seamless career transitions for individuals, providing them with the support They need to succeed in Dubai’s competitive job market.
                </p>

                <p  data-aos="fade-up">I am committed to delivering excellence, building trust, and fostering relationships that benefit both employers and job seekers.</p>

                <p className="pt-2"  data-aos="fade-up">Let’s connect and explore how I can help you achieve your recruitment or career goals.</p>
              </div>
            </div>
          </div>
          <div className="col-lg-6">
            <div className="who-we-are-right"  data-aos="fade-up">
              <img src={"/Images/about/buildings.png"} alt="Dubai Buildings" loading="lazy" className="img-fluid dubai-tower" />

              <div className="year-exp px-5 py-3"  data-aos="zoom-in">
                <h2 className="text-white">
                  <CountUp end={10} duration={4} enableScrollSpy/>
                  <i className="ri-add-line"></i></h2>
                <h6 className="text-white">Years Experience</h6>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
    </>
  )
}

export default WhoWeAre

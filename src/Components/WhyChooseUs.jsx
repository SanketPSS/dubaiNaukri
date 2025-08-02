// import "../App"
import CountUp from 'react-countup';
import MainHeading from './MainHeading';
const WhyChooseUs = () => {
  return (
    <>
          <section className="section why-choose-us">
      <div className="container-fluid px-0" data-aos="fade-up">
        <div className="row" >
          <div className="line-divider"></div>
          <div className="col-lg-11 offset-lg-1">
            <div className="why-choose-main counter--box">
              <div className="row counter">
                <div className="col-lg-8 col-md-12 why-col1">
                  <div className="why-choose-col-left d-flex">
                    <div className="why-choose-col wyc-1">
                      <img src={"/Images/Home/succesfull-jobs.png"} alt="Successful job logo" className="img-fluid mb-3" loading="lazy" />
                      <div className="why-head">
                        <h3 className="heading">
                      <CountUp end={500} useEasing={false} enableScrollSpy /> 
                          <i className="ri-add-line"></i></h3>
                      </div>
                      <p>Successful job placements</p>
                    </div>
                    <div className="why-choose-col wyc-2">
                      <img src={"/Images/Home/guidance.png"} alt="Personalized Guidance logo" className="img-fluid mb-3" loading="lazy" />
                      <div className="why-head">
                        <h3 className="heading">
                                <CountUp end={10} useEasing={false} enableScrollSpy/>
                        <i className="ri-add-line"></i>Years</h3>
                      </div>
                      <p className="mb-3">Personalized Guidance</p>
                    </div>
                    <div className="why-choose-col wyc-2">
                      <img src={"/Images/Home/client.png"} alt="Client satisfaction logo" className="img-fluid mb-3" loading="lazy" />
                      <div className="why-head">
                        <h3 className="heading">
                              <CountUp end={95} useEasing={false} enableScrollSpy/>
                           <i className="ri-percent-line ms-1"></i></h3>
                      </div>
                      <p className="mb-3">Client satisfaction</p>
                    </div>
                    <div className="why-choose-col wyc-2">
                      <img src={"/Images/Home/support.png"} alt="Support logo" className="img-fluid mb-3" loading="lazy" />
                      <div className="why-head">
                        <h3 className="heading">
                         <CountUp end={100} useEasing={false} enableScrollSpy/>
                          <i className="ri-percent-line ms-1"></i></h3>
                      </div>
                      <p>
                        Support to answer <br />
                        your queries
                      </p>
                    </div>
                  </div>
                </div>
                <div className="col-lg-4 col-md-12 why-col2">
                  <div className="why-pill">
                    <MainHeading heading="Why Choose Us ?"/>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
    </>
  )
}

export default WhyChooseUs

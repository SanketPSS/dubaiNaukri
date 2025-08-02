import data from '../Utils/CoreValue.json'
import MainHeading from './MainHeading'
import SubHeading from './SubHeading'

const CoreValue = () => {
  return (
    <>
      <section className="section core-values">
        <div className="container my-3">
           <SubHeading title="WHAT WE DID"/>
              <MainHeading heading="Core Values" animation="fade-up"/>
          <div className="core-value-cards container ps-0" data-aos="fade-up">
            <div className="row gy-5">
              {/* Card 1  */}
              {
                data.map((value) => (
                  <div className="col-lg-3">
                    <div className="core-card px-4 py-4 dubai-card">
                      <img src={"/Images/Home/cv.png"} alt="Services Logo" className="img-fluid service-logo" loading="lazy" />
                      <img src={"/Images/Home/job.png"} alt="Services Logo" className="img-fluid service-logo2" loading="lazy" />
                      <h5 className="py-3">{value.Title}</h5>
                      <p>{value.Description}</p>
                    </div>
                  </div>
                ))
              }
            </div>
          </div>
        </div>
      </section>

      {/* Core Values blank section  */}
      <section className="section core-blank">
        <div className="section"></div>
      </section>
    </>
  )
}

export default CoreValue

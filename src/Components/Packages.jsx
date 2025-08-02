import serviceData from '../Utils/Packages.json'
import MainHeading from './MainHeading'
const Packages = () => {
  return (
    <>
      <section className="section service-packages">
        <div className="container pb-3">
          <div className='tailored-h2'>
            <MainHeading heading="Tailored Service Packages to Kick-start Your Career in Dubai" animation="fade-up"/>
          </div>

          <div className="row pt-5 gy-5" data-aos="fade-up">
            {/* package 1  */}
            {
              serviceData.map((card) => (
                <div className="col-lg-4">
                  <div className={`${"package pack-1 p-4 p1"} ${card.blue}`}>
                    <div className="standardP mb-3">{card.category}</div>
                    <h2>{card.packageName}</h2>
                    <p className="py-3">{card.packageDesc}</p>
                    <h6 className="pt-4 pb-3">What's included:</h6>
                    <ul className="d-flex flex-column gap-2">
                      <div className="pack-li">
                        <i className="ri-check-line"></i>
                        <li>{card.feature1}</li>
                      </div>
                      <div className="pack-li">
                        <i className="ri-check-line"></i>
                        <li>{card.feature2}</li>
                      </div>
                      <div className="pack-li">
                        <i className="ri-check-line"></i>
                        <li>{card.feature3}</li>
                      </div>
                      <div className="pack-li">
                        <i className="ri-check-line"></i>
                        <li>{card.feature4}</li>
                      </div>
                      <div className="pack-li">
                        <i className={card.check}></i>
                        <li>{card.feature5}</li>
                      </div>
                      <div className="pack-li">
                        <i className={card.check}></i>
                        <li>{card.feature6}</li>
                      </div>
                      <div className="pack-li">
                        <i className={card.check}></i>
                        <li>{card.feature7}</li>
                      </div>
                      <div className="pack-li">
                        <i className={card.check}></i>
                        <li>{card.feature8}</li>
                      </div>
                      <div className="pack-li">
                        <i className={card.check}></i>
                        <li>{card.feature9}</li>
                      </div>
                      <div className="pack-li">
                        <i className={card.check}></i>
                        <li>{card.feature10}</li>
                      </div>
                    </ul>
                    <button>Fees : ₹{card.fees}/-</button>
                  </div>
                </div>
              ))
            }
          </div>
        </div>
      </section>
    </>
  )
}

export default Packages

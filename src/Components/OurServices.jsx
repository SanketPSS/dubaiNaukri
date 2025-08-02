// import "../App"
    import OwlCarousel from 'react-owl-carousel';
    import data from "../Utils/OurServices.json"
import SubHeading from './SubHeading';
import MainHeading from './MainHeading';

    function MyCarouselComponent() {
      const options = {
          loop: true,
        margin: 20,
        dots: false,
        nav: true,
       navText: [`<i class="fa-solid fa-arrow-left-long"></i>`, `<i class="fa-solid fa-arrow-right-long"></i>`],
        autoplayTimeout: 1500,
        autoplayHoverPause: true,
        responsive: {
          0: { items: 1 },
          600: { items: 3 },
          1000: { items: 4 }
        }
      };

      return (
        
        <OwlCarousel className="owl-theme carousel-home" {...options} data-aos="fade-up">
            {/* 1 */}
            {
                data.map((card, i)=>(
          <div className="item carousel-card dubai-card"> <img src={"/Images/Home/cv.png"} alt="Services Logo" className="img-fluid service-logo" loading="lazy" />
            <img src={"/Images/Home/job.png"} alt="Services Logo" className="img-fluid service-logo2" loading="lazy" />
            <h5 className="py-3">{card.serviceName}</h5>
            <p className="pb-3">{card.serviceDesc}</p>
            <a href="#">Read More <i className="fa-solid fa-arrow-right-long ms-1"></i></a></div>
                ))
    }
        </OwlCarousel>
      );
    }

const OurServices = () => {

  return (
    <>
       <section className="section our-services">
      <div className="container">
        <SubHeading title="our best services"/>
        <MainHeading heading="Tailored Services to Kickstart Your Career in Dubai" animation="fade-up" className="pt-4"/>
    <MyCarouselComponent/>
      </div>
    </section>
    </>
  )
}

export default OurServices

    import OwlCarousel from 'react-owl-carousel';
    import data from "../Utils/Testimonials.json";

  function TestimonialCarousel() {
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
          600: { items: 1 },
          1000: { items: 1 }
        }
      };

      return (
        
        <OwlCarousel className="owl-theme about-carousel-main" {...options} data-aos="fade-up">
            {/* 1 */}
            {
              data.map((card)=>(
              <div className="about-carousel-card item">
            <img src={card.Image} alt="Sarah Matthews" className="img-fluid" loading="lazy"/>
            <h6 className="py-4">{card.Description}</h6>
            <p>{card.Name}</p>
        </div>
         ))
            }
        </OwlCarousel>
      );
    }

const Testimonials = () => {
  return (
    <>
        <section className="section about-carousel">
<div className="container"  data-aos="fade-up">
    <TestimonialCarousel/>
    <div className="about-carousel-main owl-carousel owl-theme">

       {/* Card1  */}
        <div className="about-carousel-card item">
            <img src={"/Images/about/hr-manager.png"} alt="Sarah Matthews" className="img-fluid" loading="lazy"/>
            <h6 className="py-4">Dubai Naukri.com made my relocation and job search seamless. Within weeks, I found a position that perfectly matched my skills. Their guidance and support were invaluable.</h6>
            <p>Sarah Matthews, HR Manager</p>
        </div>

    {/* Card2 */}
        <div className="about-carousel-card item">
            <img src={"/Images/about/hr-manager.png"} alt="Sarah Matthews" className="img-fluid" loading="lazy"/>
            <h6 className="py-4">Dubai Naukri.com made my relocation and job search seamless. Within weeks, I found a position that perfectly matched my skills. Their guidance and support were invaluable.</h6>
            <p>Sarah Matthews, HR Manager</p>
        </div>

     {/* Card3 */}
        <div className="about-carousel-card item">
            <img src={"/Images/about/hr-manager.png"} alt="Sarah Matthews" className="img-fluid" loading="lazy"/>
            <h6 className="py-4">Dubai Naukri.com made my relocation and job search seamless. Within weeks, I found a position that perfectly matched my skills. Their guidance and support were invaluable.</h6>
            <p>Sarah Matthews, HR Manager</p>
        </div>

        {/* Card4  */}
        <div className="about-carousel-card item">
            <img src={"/Images/about/hr-manager.png"} alt="Sarah Matthews" className="img-fluid" loading="lazy"/>
            <h6 className="py-4">Dubai Naukri.com made my relocation and job search seamless. Within weeks, I found a position that perfectly matched my skills. Their guidance and support were invaluable.</h6>
            <p>Sarah Matthews, HR Manager</p>
        </div>
    </div>
</div>
  </section>
    </>
  )
}

export default Testimonials

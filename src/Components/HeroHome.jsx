import { useTypewriter, Cursor } from 'react-simple-typewriter'
import "../index.css"

const HeroHome = () => {
    const [text] = useTypewriter({
    words: ['Naukri.com', 'Naukri.com', 'Naukri.com'],
    loop: true,
    typeSpeed: 80
  })
  return (
    <>
       <section className="hero hero-home">
      <div className="container">
        <div className="row gy-5">
          <div className="col-lg-6" data-aos="fade-right">
            <div className="hero-left">
              <h1 className="pb-4">Welcome to Dubai <br /> {text}  <Cursor /> </h1>
              <p className="pt-2">
                With over two decades of entrepreneurial and leadership experience, I have dedicated my career to bridging the gap between talent and opportunity. I specialize in helping individuals
                secure rewarding positions in Dubai while enabling businesses to identify and recruit top talent. Having worked across diverse sectors such as banking, real estate, sales, and business
                development, I possess a deep understanding of market dynamics and recruitment needs within the Middle East.
              </p>
              <p className="py-3">I am committed to delivering excellence, building trust, and fostering relationships that benefit both employers and job seekers.</p>
              <p>Let’s connect and explore how I can help you achieve your recruitment or career goals.</p>
            </div>
          </div>
          <div className="col-lg-6" data-aos="fade-left">
            <div className="hero-right">
              <img src={"/Images/Home/hero-img2.png"} alt="Dubai Towers" className="img-fluid" loading="lazy" />
            </div>
          </div>
        </div>
      </div>
    </section>
    </>
  )
}

export default HeroHome

import Hero from '../Components/Hero'
import WhoWeAre from '../Components/WhoWeAre'
import CoreValue from '../Components/CoreValue'
import Placement from '../Components/Placement'
import ReadytoStart from '../Components/ReadytoStart'
import Testimonials from '../Components/Testimonials'
import PageTitles from '../Components/PageTitles'

const About = () => {
  PageTitles("About us");
  return (
    <div>
     <Hero title="About Us"/> 
     <WhoWeAre/>
     <CoreValue/>
     <Placement/>
     <Testimonials/>
     <ReadytoStart/>
    </div>
  )
}

export default About

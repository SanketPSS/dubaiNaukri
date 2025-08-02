import Hero from '../Components/Hero';
import Packages from '../Components/Packages';
import FAQ from '../Components/FAQ';
import ReadytoStart from '../Components/ReadytoStart';
import PageTitles from '../Components/PageTitles';

const Services = () => {
   PageTitles("Services");
  return (
    <div>
        <Hero title="Our Services"/>
   <Packages/>
   <FAQ/>
   <ReadytoStart/>
    </div>
  )
}

export default Services

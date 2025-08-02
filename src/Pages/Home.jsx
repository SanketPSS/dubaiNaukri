
import HeroHome from "../Components/HeroHome";
import OurServices from "../Components/OurServices";
import WhyChooseUs from '../Components/WhyChooseUs';
import ReadytoStart from '../Components/ReadytoStart';
import PageTitles from "../Components/PageTitles";


const Home = () => {
   PageTitles("Home");
  return (
    <div>
      <HeroHome/>
      <OurServices/>
      <WhyChooseUs/>
      <ReadytoStart/>
 
    </div>
  )
}

export default Home

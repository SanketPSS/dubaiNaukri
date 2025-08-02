import CountUp from 'react-countup'
import data from "../Utils/Placements.json"

const Placement = () => {
  return (
   <>
       <section className="section successfull-jobs">
<div className="container counter--box"  data-aos="fade-up">
    <div className="row counter gy-5">
        {/* box 1  */}
        {
            data.map((card)=>(
               <div className="col-lg-3">
    <div className="jobs-box">
        <img src={card.Image} alt="Success image" className="img-fluid" loading="lazy"/>
        <h3 className="pt-4 pb-2 heading">
            <CountUp end={card.Number} enableScrollSpy/>
            <i className="ri-add-line"></i></h3>
        <h6>{card.Title}</h6>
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

export default Placement

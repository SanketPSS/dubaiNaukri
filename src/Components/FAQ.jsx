import React from 'react'
import MainHeading from './MainHeading'
import data from "../Utils/FAQ.json"

const FAQ = () => {
  return (
    <>
       <section className="section hero faq">
      <div className="container">
        <MainHeading heading="Frequently asked questions" className="text-white" animation="fade-up"/>
        <div className="faq-main mt-3">
          <div className="accordion accordion-flush" id="accordionFlushExample">
            {
              data.map((card)=>(
  <div className="accordion-item" data-aos="fade-up">
              <h2 className="accordion-header">
                <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target={card.target} aria-expanded="false" aria-controls={card.ids}>
                  {card.AccordHead}
                </button>
              </h2>
              <div id={card.ids} className="accordion-collapse collapse" data-bs-parent="#accordionFlushExample">
                <div className="accordion-body">
                {card.AccordBody}
                </div>
              </div>
            </div>
              ))
            }
          </div>
        </div>
      </div>
    </section>
     <div class="faq-blank py-4"></div>
    </>
  )
}

export default FAQ

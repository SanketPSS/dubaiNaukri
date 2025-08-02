import React from 'react'

const ModalContact = () => {
  return (
   <>
       <div className="modal" tabindex="-1" id="exampleModal">
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-form-main d-flex">
              <div className="modal-image">
                <img src={"/Images/form-bg2.png"} alt="Building" />
                <div className="form-overlay">
                  <div className="modal-addrs">
                    <div className="addrs-box">
                      <i className="fa-solid fa-location-dot me-3 text-white"></i>
                      <div>
                        <h3 className="pb-3">Address</h3>
                        <p>
                          Downtown Dubai, Dubai, <br />
                          United Arab Emirates
                        </p>
                      </div>
                    </div>
                    <div className="addrs-box py-5">
                      <i className="ri-phone-line me-3"></i>
                      <div>
                        <h3 className="pb-3">lets Talk</h3>
                        <a href="tel: +91 9846337263">+91 973346627</a>
                      </div>
                    </div>
                    <div className="addrs-box">
                      <i className="fa-regular fa-envelope me-3"></i>
                      <div>
                        <h3 className="pb-3">General Support</h3>
                      <a href="info@dubai_naukri.com">info@dubai_naukri.com</a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            {/* right  */}
              <div className="modal-form py-3 pe-4">
                <div className="form-head">
                  <h3 className="">Send us a message</h3>
                  <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close" title="Close"></button>
                </div>
                <form className="needs-validation" novalidate>
                  <div className="has-validation mt-3 mb-2">
                    <label htmlFor="validationCustom01" className="form-label">Name :</label>
                    <input type="text" className="form-control" id="validationCustom01" required />
                    <div className="valid-feedback">Looks good!</div>
                    <div className="invalid-feedback">Please provide a name.</div>
                  </div>
                  <div className="has-validation">
                    <label htmlFor="validationCustom02" className="form-label">Email :</label>
                    <input type="email" className="form-control" id="validationCustom02" required />
                    <div className="valid-feedback">Looks good!</div>
                    <div className="invalid-feedback">Please provide a email.</div>
                  </div>
                  <div className="has-validation my-2">
                    <label htmlFor="validationCustom03" className="form-label">Number :</label>
                    <input type="number" className="form-control" id="validationCustom03" required />
                    <div className="valid-feedback">Looks good!</div>
                    <div className="invalid-feedback">Please provide a number.</div>
                  </div>
                  <div className="has-validation">
                    <label htmlFor="validationCustom04" className="form-label">Message :</label>
                    <textarea className="form-control" id="validationCustom04" required></textarea>
                    <div className="valid-feedback">Looks good!</div>
                    <div className="invalid-feedback">Please provide any message.</div>
                  </div>
                  <div className="mt-3 text-center">
                    <button className="btn btn-modl" type="submit">Send Message</button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default ModalContact

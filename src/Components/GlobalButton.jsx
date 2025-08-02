import React from 'react'

const GlobalButton = ({btnText, animate}) => {
  return (
    <>
        <button className="nav-btn" data-bs-toggle="modal" data-bs-target="#exampleModal" data-aos={animate}>
                  <span className="c-btn__label"><i className="fa-regular fa-envelope me-2"></i>{btnText}</span>
                </button>
    </>
  )
}

export default GlobalButton

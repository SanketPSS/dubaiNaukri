import React from 'react'

const MainHeading = ({heading,className,animation}) => {
  return (
    <>
        <h2 data-aos={animation} className={`tail-h2 pt-1 ${className}`}>{heading}</h2>
    </>
  )
}

export default MainHeading

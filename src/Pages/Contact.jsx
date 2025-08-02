import React from 'react'
import HeroContact from '../Components/HeroContact'
import Map from '../Components/Map'
import ReadytoStart from '../Components/ReadytoStart'
import PageTitles from '../Components/PageTitles'

const Contact = () => {
   PageTitles("Contact");
  return (
    <div>
      <HeroContact/>
      <Map/>
      <ReadytoStart/>
    </div>
  )
}

export default Contact

import { useEffect } from 'react'

const Preloader = () => {
 
useEffect(() => {
    var loader = document.getElementById("pre-loader1");
  window.addEventListener("load", function () {
    setTimeout(function(){        
  $('#pre-loader1').fadeOut();
  $('#pre-loader1').delay(150).fadeOut('slow'); 
}, 2000);
  });
    }, )
 
  return (
      <div id="pre-loader1"></div>
  )
}

export default Preloader

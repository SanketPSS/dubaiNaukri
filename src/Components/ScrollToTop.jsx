import { useEffect } from "react"
import "../App.js"
const ScrollToTop = () => {
  const goToTop = () =>{
    window.scrollTo({top:0, left:0, behavior: "smooth"})
  }
  const listenToScroll = () => {
      let scrollProgress = document.getElementById("progress");
window.addEventListener("scroll", () => {
  if (window.scrollY > 150) {
    scrollProgress.style.display = "grid";
  } else {
    scrollProgress.style.display = "none";
  }
});
  }
  useEffect(() => {
  window.addEventListener("scroll", listenToScroll)
  }, [])
  
  return (
    <>
         <div id="progress" title="Scroll to top" onClick={goToTop}>
           <a 
             ><span id="progress-value">
               <i class="ri-arrow-up-s-line"></i>
              </span></a>
         </div>
    </>
  )
}

export default ScrollToTop

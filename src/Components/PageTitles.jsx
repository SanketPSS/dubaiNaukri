import { useEffect } from 'react';
const PageTitles = (title) => {
   useEffect(()=>{
     document.title = `Dubai Naukri.com - ${title}`;
   }, [])
}

export default PageTitles

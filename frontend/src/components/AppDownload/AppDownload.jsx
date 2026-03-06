import React from 'react'
import './AppDownload.css'
// Assuming you have a CSS file for styling
import { assets } from '/src/assets/assets'
// Adjust the path if necessary
const AppDownload = ()=> {
  return (
    <div className='app-download' id='app-download'>
      <p>For Better Experience Download <br/>Tomato App
      </p>
      <div className="app-download-platforms">
         <img src={assets.play_store} alt="" />
      <img src={assets.app_store} alt="" />
      </div>
     
    </div>
  )
}

export default AppDownload;

import React from 'react';
import './iframee.css'
function Iframee () {
  return (
    <div>
      <h1>House Details</h1>
      <iframe
        src="https://kuula.co/share/collection/7fyLY?logo=0&info=0&fs=1&vr=1"
        title="VR House Tour of Sample Property"
        width="100%"
        height="640"
        frameBorder="0"
        allowFullScreen
      ></iframe>
    </div>
  );
}

export default Iframee;
import React from 'react';
import './css/MapSection.css';

const MapSection = () => { 
  return (
    <section className="map-section-wrapper">
      <div className="map-container">
        <div className="map-info"> 
          <h2 className="info-title maintit">Global Headquarters</h2>
          <p className="map-text mainsub">MARS Automotive Designers, Industrial Zone, Coimbatore</p>
        </div>
        <div className="map-frame">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d125322.44153161047!2d76.88483284050672!3d11.012014524419736!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba859af2f973813%3A0xf54246da6998f2f3!2sCoimbatore%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1712210000000!5m2!1sen!2sin" 
            width="100%" 
            height="450" 
            style={{ border: 0 }} 
            allowFullScreen="" 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
            title="MARS Location"
          ></iframe>
        </div>
      </div>
    </section>
  );
};

export default MapSection;
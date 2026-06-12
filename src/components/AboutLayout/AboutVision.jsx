import React, { useState, useCallback, memo } from 'react';
import './css/AboutVision.css';
import { Link } from 'react-router-dom';

// High-speed static imports 
import visionImg from "../../assets/truck6.webp";
import missionImg from "../../assets/truck7.webp";
import valuesImg from "../../assets/truck8.webp";

const AboutVision = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const innovationData = [
    { 
      title: "VISION", 
      desc: "we don't just build vehicles; we engineer assets. our philosophy is rooted in the uncompromising strength of steel and the precision of modern robotics.",
      image: visionImg
    },
    { 
      title: "MISSION", 
      desc: "To redefine industrial mobility through rigorous fabrication standards and modular design architecture that withstands the harshest environments on Earth.",
      image: missionImg
    },
    { 
      title: "OUR VALUES", 
      desc: "Structural integrity, absolute transparency in technical specs, and a relentless pursuit of engineering perfection without aesthetic compromise.",
      image: valuesImg
    }
  ];

  const handleMouseEnter = useCallback((index) => {
    if (window.innerWidth > 994) {
      setActiveIndex(index);
    }
  }, []);

  const handleClick = useCallback((index) => {
    setActiveIndex(index);
  }, []);

  return (
    <section className="innovation-section bg-black text-white" data-bg="white">
      {/* Visual Memory Pre-load Engine: Instantly caching assets */}
      <div className="mobile-pre-cache-layer" aria-hidden="true">
        {innovationData.map((item, idx) => (
          <img key={`cache-${idx}`} src={item.image} alt="preload" />
        ))}
      </div>

      <div className="container py-5">
        
        {/* Header Section */}
        <div className="row mb-5">
          <div className="col-12">
            <div className='d-flex flex-column flex-lg-row justify-content-between align-items-start text-center text-lg-start'>
              <div className='col-12 col-lg-5'>
                <p className="text-orange-small mb-3 mainsub">SUSTAINABILITY & INNOVATION</p>
              </div> 
              <div className="d-flex flex-column flex-lg-row col-12 col-lg-7 align-items-start align-items-lg-end text-center text-lg-start">
                <h2 className="innovation-main-title col-12 col-lg-9 maintit">
                  INNOVATING HEAVY VEHICLE MANUFACTURE WITH EFFICIENT PROCESSES, DURABLE MATERIALS, AND FORWARD-THINKING ENGINEERING SOLUTIONS.
                </h2>
                
                <div className='w-100 d-flex justify-content-center justify-content-lg-start text-center text-lg-start'>
                  <Link to="/service" className="text-decoration-none">
                    <button className="blog-swap-Innovation col-lg-3 mt-3 mt-lg-0">
                      <span className="arrow">→</span>
                      <span className="text">EXPLORE NOW</span>
                    </button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="row mt-4 align-items-start">
          
          {/* ================= DESKTOP VIEW ONLY (995px and up bounds securely) ================= */}
          <div className="col-lg-5 d-none d-lg-block desktop-frame-hide">
            <div className="innovation-img-frame rounded overflow-hidden">
              <div 
                className="desktop-image-striper"
                style={{ transform: `translate3d(0, -${activeIndex * 100}%, 0)` }}
              >
                {innovationData.map((item, idx) => (
                  <img 
                    key={idx}
                    src={item.image} 
                    alt={item.title} 
                    loading="eager"
                    decoding="sync"
                  />
                ))}
              </div>
            </div>
          </div>

          {/* ================= LIST CONTAINER (Adaptive Tablet + Phone Layout) ================= */}
          <div className="col-lg-7 ps-lg-5 target-list-width">
            <div className="innovation-list-container">
              {innovationData.map((item, index) => {
                const isActive = activeIndex === index;
                return (
                  <div key={index} className="list-item-wrapper-responsive">
                    
                    {/* Interactive List Item Row */}
                    <div 
                      className={`innovation-list-item ${isActive ? 'active-row' : ''}`}
                      onMouseEnter={() => handleMouseEnter(index)}
                      onClick={() => handleClick(index)}
                    >
                      <div className="row align-items-center w-100 g-0">
                        <div className="col-10 col-md-5">
                          <h5 className="list-title m-0 mainsub">{item.title}</h5>
                        </div>
                        {/* Hidden dynamically on 76 system widths */}
                        <div className="col-md-6 d-none d-md-block inline-desc-responsive">
                          <p className="list-desc m-0 maindes">{item.desc}</p>
                        </div>
                        <div className="col-2 col-md-1 text-end">
                          <span className={`list-arrow ${isActive ? 'rotated' : ''}`}>→</span>
                        </div>
                      </div>
                    </div>

                    {/* ================= HIGH-SPEED DROPDOWN PANEL (768px to 994px Lag Solved) ================= */}
                    <div className={`mobile-accordion-panel responsive-accordion-show ${isActive ? 'panel-open' : ''}`}>
                      <div className="mobile-panel-inner">
                        <p className="list-desc hidden-desc-control px-3 pt-3 text-black text-center">
                          {item.desc}
                        </p>
                        <div className="px-3 pb-3">
                          <img 
                            src={item.image} 
                            alt={item.title} 
                            className="img-fluid rounded mobile-gpu-img" 
                            loading="eager"
                            decoding="sync"
                          />
                        </div>
                      </div>
                    </div>

                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default memo(AboutVision);
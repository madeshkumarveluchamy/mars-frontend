import React, { useState, useCallback, memo } from 'react';
import './css/Inovation.css';
import { Link } from 'react-router-dom';

// Smooth rendering-kaga images-ah munnadiye import panniduvom
import brighttruckbackground from "../../../assets/brighttruckbackground.webp";
import proffesionalwelder from "../../../assets/proffesionalwelder.webp";
import crosswelding from "../../../assets/crosswelding.webp";
import weldinglorrybody from "../../../assets/weldinglorrybody.webp";

const Innovation = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const innovationData = [
    { 
      title: "EFFICIENT MANUFACTURING", 
      desc: "Using advanced fabrication methods for reliable and resource-efficient production.",
      image: brighttruckbackground
    },
    { 
      title: "ENGINEERING INNOVATION", 
      desc: "Continuous design improvements for stronger, safer vehicle bodies.",
      image: proffesionalwelder
    },
    { 
      title: "INDUSTRY PARTNERSHIPS", 
      desc: "Collaborating with clients to deliver dependable heavy vehicle solutions.",
      image: crosswelding
    },
    { 
      title: "ADVANCED TECHNOLOGY", 
      desc: "Integrating modern machinery for precision and performance.",
      image: weldinglorrybody
    }
  ];

  const handleMouseEnter = useCallback((index) => {
    if (window.innerWidth > 991) {
      setActiveIndex(index);
    }
  }, []);

  const handleClick = useCallback((index) => {
    setActiveIndex(index);
  }, []);

  return (
    <section className="innovation-section bg-black text-white" data-bg="white">
      {/* Visual Memory Engine: Load images instantly in background */}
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
                <p className="text-orange-small mb-3">SUSTAINABILITY & INNOVATION</p>
              </div> 
              <div className="d-flex flex-column flex-lg-row col-12 col-lg-7 align-items-start align-items-lg-end text-center text-lg-start">
                <h2 className="innovation-main-title col-12 col-lg-9">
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
          
          {/* ================= DESKTOP VIEW ONLY (992px and up) ================= */}
          <div className="col-lg-5 d-none d-lg-block">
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

          {/* ================= LIST CONTAINER (Adaptive Framework) ================= */}
          <div className="col-lg-7 ps-lg-5">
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
                          <h5 className="list-title m-0">{item.title}</h5>
                        </div>
                        {/* Desktop Description: Hidden only on clean custom responsive query blocks */}
                        <div className="col-md-6 d-none d-md-block responsive-desc-hide">
                          <p className="list-desc m-0">{item.desc}</p>
                        </div>
                        <div className="col-2 col-md-1 text-end">
                          <span className={`list-arrow ${isActive ? 'rotated' : ''}`}>→</span>
                        </div>
                      </div>
                    </div>

                    {/* ================= HIGH-SPEED ACCORDION CONTAINER (Active below 991px) ================= */}
                    <div className={`mobile-accordion-panel ${isActive ? 'panel-open' : ''}`}>
                      <div className="mobile-panel-inner">
                        <p className="list-desc px-3 pt-3 text-black text-center">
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

export default memo(Innovation);
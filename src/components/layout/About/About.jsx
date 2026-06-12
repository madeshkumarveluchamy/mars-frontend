import React, { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import "./css/About.css";
import { Link } from "react-router-dom";

// Assets
import aboutclients from "../../../assets/aboutclients.webp";
import aboutsmallimage1 from "../../../assets/aboutsmallimage1.webp";
import aboutsmallimage2 from "../../../assets/aboutsmallimage2.webp";
import aboutsmallimage3 from "../../../assets/aboutsmallimage3.webp";
import aboutsmallimage5 from "../../../assets/aboutsmallimage5.webp";
import aboutsmallimage6 from "../../../assets/aboutsmallimage6.webp";
import aboutchangeimg1 from "../../../assets/aboutchangeimg1.webp";
import aboutchangeimg2 from "../../../assets/aboutchangeimg2.webp";
import aboutchangeimg3 from "../../../assets/aboutchangeimg3.webp";
import aboutchangeimg4 from "../../../assets/aboutchangeimg4.webp";
import aboutchangeimg5 from "../../../assets/aboutchangeimg5.webp";
import aboutchangeimg6 from "../../../assets/aboutchangeimg6.webp";

const SlotCounter = ({ value, baseDirection = "up" }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const digits = Array.from(String(value));

  return (
    <span ref={ref} className="slot-wrapper-inline">
      {digits.map((digit, i) => {
        if (isNaN(parseInt(digit))) return <span key={i} className="slot-static-char">{digit}</span>;
        const isOdd = i % 2 !== 0;
        const finalDirection = isOdd ? (baseDirection === "up" ? "down" : "up") : baseDirection;

        return (
          <span key={i} className="digit-column">
            <motion.div
              initial={{ y: finalDirection === "up" ? "0%" : "-90.9%" }}
              animate={isInView ? { y: finalDirection === "up" ? "-90.9%" : "0%" } : {}}
              transition={{ duration: 2.5, ease: [0.45, 0.05, 0.55, 0.95], delay: i * 0.1 }}
              className="digit-strip"
            >
              {finalDirection === "up" ? (
                <>
                  {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => <span key={num}>{num}</span>)}
                  <span className="target-digit">{digit}</span>
                </>
              ) : (
                <>
                  <span className="target-digit">{digit}</span>
                  {[9, 8, 7, 6, 5, 4, 3, 2, 1, 0].map((num) => <span key={num}>{num}</span>)}
                </>
              )}
            </motion.div>
          </span>
        );
      })}
    </span>
  );
};

const About = () => {
  const servicesData = [
    { id: "img1", title: "REQUIREMENT & DESIGN PLANNING", desc: "Driving innovation and efficiency across the landscape.", icon: aboutsmallimage1, image: aboutchangeimg1 },
    { id: "img2", title: "MATERIAL SELECTION", desc: "Committed to advancing performance and safety.", icon: aboutsmallimage2, image: aboutchangeimg2 },
    { id: "img3", title: "FRAME FABRICATION", desc: "Driving innovation and operational refinings.", icon: aboutsmallimage3, image: aboutchangeimg3 },
    { id: "img4", title: "PANEL & INSULATION INSTALLATION", desc: "Transforming industry challenges with technology.", icon: aboutsmallimage1, image: aboutchangeimg4 },
    { id: "img5", title: "SURFACE FINISHING & PAINTING", desc: "Ensuring reliable operations through expert engineering.", icon: aboutsmallimage5, image: aboutchangeimg5 },
    { id: "img6", title: "QUALITY INSPECTION & DELIVERY", desc: "Practical solutions for complex technical challenges.", icon: aboutsmallimage6, image: aboutchangeimg6 },
  ];

  // Store active image ID instead of resource paths string parameters
  const [activeImageId, setActiveImageId] = useState("img1");
  
  const [isDesktop, setIsDesktop] = useState(window.innerWidth > 992);

  useEffect(() => {
    const handleResize = () => setIsDesktop(window.innerWidth > 992);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleHover = (id) => {
    if (isDesktop) {
      setActiveImageId(id);
    }
  };

  return (
    <section className="about-section" data-bg="black" id="about">
      <div className="container-xxl">
        
        {/* ================= TOP METRICS STATS HEADER BLOCK ================= */}
        <div className="row ps-3 mb-3 align-items-center stats-row d-flex flex-md-row-reverse">
          <div className="col-12 col-md-9 ps-lg-5  flex-wrap text-center text-lg-start">
            <p className="text-oranges fw-bold mb-md-2 mainsub">ABOUT US</p>
            <h2 className="about-heading fw-bold mb-md-4 maintit">
              MARS Automotive Designers manufactures durable, precision-engineered heavy vehicle bodies built for demanding industrial and commercial applications.
            </h2>
            <p className="text-muted about-desc text-center text-lg-start w-100 maindes">
              MARS Automotive Designers specializes in heavy-duty vehicle body manufacturing, delivering strong, durable, and precision-built solutions for industrial applications.
            </p>
            
            <div className="d-flex justify-content-center justify-content-lg-start">
              <Link to="/blog" className="text-decoration-none">
                <button className="blog-swap">
                  <span className="arrow">→</span>
                  <span className="text">EXPLORE OUR BLOG</span>
                </button>
              </Link>
            </div>
          </div>

          <div className="col-lg-3 pe-3 border-dark about-us stats-left">
            <h1 className="display-1 fw-bold mb-0 main-stat-container">
              <SlotCounter value={20} baseDirection="up" />
              <span className="stat-suffix">+</span>
            </h1>
            
            <p className="fw-bold letter-spacing-1 d-flex justify-content-center">YEARS OF EXPERTISE</p>
            <div className="horizontalLine"></div>
            <div className="mt-5 d-flex align-items-center justify-content-center gap-3">
              <div className="client-avatars">
                <img src={aboutclients} alt="Happy Clients" className="single-avatar-img" />
              </div>

              <div className="client-stats">
                <div className="fw-bold mb-0 count-text secondary-stat-container position-relative">
                  <SlotCounter value={4} baseDirection="up" className="text-center singam" />
                  <span className="stat-suffix">.</span>
                  <SlotCounter value={5} baseDirection="down" className="text-center"/>
                  <span className="stat-suffix">K</span>
                </div>
                <p className="small text-muted mb-0 happy-label">HAPPY CLIENTS</p>
              </div>
            </div>
          </div>
        </div>

        {/* ================= LOWER ROW GRID PIPELINE ================= */}
        <div className="row g-5 mt-3">
          
          {/* Left Column: Service Selection Lists */}
          <div className="col-lg-6">
            <div className="row g-0 services-grid">
              {servicesData.map((service, index) => (
                <div
                  key={index}
                  className="col-md-6 service-item p-4"
                  onMouseEnter={() => handleHover(service.id)}
                >
                  <div className="service-icon-wrapper mb-3 d-flex justify-content-center justify-content-lg-start">
                    <img src={service.icon} alt={service.title} className="service-geometric-icon" />
                  </div>
                  <h6 className="fw-bold mb-3 service-title d-flex justify-content-center justify-content-lg-start text-center text-lg-start mainsub">
                    {service.title}
                  </h6>
                  <p className="small text-muted mb-3 service-desc d-flex justify-content-center justify-content-lg-start text-center text-lg-start maindes">
                    {service.desc}
                  </p>
                  
                  {/* On Mobile/Tablet Viewports Layer Renders Directly Below Description */}
                  {!isDesktop && (
                    <div className="mobile-service-image mb-3 text-center welding-img">
                      <img src={service.image} className="img-fluid rounded welding-img-img" alt={service.title} />
                    </div>
                  )}

                  <a href="#" className="view-more text-decoration-none fw-bold">VIEW MORE →</a>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: PRELOADED ULTRA FAST BULLETPROOF HARDWARE ACCELERATED FRAME */}
          {isDesktop && (
            <div className="col-lg-6">
              <div className="welding-img-wrapper shadow-lg position-relative bg-dark rounded-3 overflow-hidden">
                {servicesData.map((service) => (
                  <img
                    key={service.id}
                    src={service.image}
                    alt={service.title}
                    className={`preloaded-dynamic-swap-img position-absolute top-0 start-0 w-100 h-100 object-fit-cover ${
                      activeImageId === service.id ? "opacity-visible" : "opacity-hidden"
                    }`}
                  />
                ))}
              </div>
            </div>
          )}

        </div>

      </div>
    </section>
  );
};

export default About;
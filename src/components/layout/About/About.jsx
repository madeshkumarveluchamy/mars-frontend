import React, { useEffect, useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import "./css/About.css";
import { Link } from "react-router-dom";

// Assets
import aboutclients from "../../../assets/aboutclients.png";
import weldinglorrybody from "../../../assets/weldinglorrybody.png";
import aboutsmallimage1 from "../../../assets/aboutsmallimage1.png";
import aboutsmallimage2 from "../../../assets/aboutsmallimage2.png";
import aboutsmallimage3 from "../../../assets/aboutsmallimage3.png";
import hello from "../../../assets/1234.png";
import aboutsmallimage5 from "../../../assets/aboutsmallimage5.png";
import aboutsmallimage6 from "../../../assets/aboutsmallimage6.png";
import aboutchangeimg1 from "../../../assets/aboutchangeimg1.jpg";
import aboutchangeimg2 from "../../../assets/aboutchangeimg2.jpg";
import aboutchangeimg3 from "../../../assets/aboutchangeimg3.jpg";
import aboutchangeimg4 from "../../../assets/aboutchangeimg4.jpg";
import aboutchangeimg5 from "../../../assets/aboutchangeimg5.jpg";
import aboutchangeimg6 from "../../../assets/aboutchangeimg6.jpg";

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
    { title: "REQUIREMENT & DESIGN PLANNING", desc: "Driving innovation and efficiency across the landscape.", icon: aboutsmallimage1, image: aboutchangeimg1 },
    { title: "MATERIAL SELECTION", desc: "Committed to advancing performance and safety.", icon: aboutsmallimage2, image: aboutchangeimg2 },
    { title: "FRAME FABRICATION", desc: "Driving innovation and operational refinings.", icon: aboutsmallimage3, image: aboutchangeimg3 },
    { title: "PANEL & INSULATION INSTALLATION", desc: "Transforming industry challenges with technology.", icon: hello, image: aboutchangeimg4 },
    { title: "SURFACE FINISHING & PAINTING", desc: "Ensuring reliable operations through expert engineering.", icon: aboutsmallimage5, image: aboutchangeimg5 },
    { title: "QUALITY INSPECTION & DELIVERY", desc: "Practical solutions for complex technical challenges.", icon: aboutsmallimage6, image: aboutchangeimg6 },
  ];

  const [activeImage, setActiveImage] = useState(servicesData[0].image);
  
  // Logic to detect if we are on a desktop (width > 992px)
  const [isDesktop, setIsDesktop] = useState(window.innerWidth > 992);

  useEffect(() => {
    const handleResize = () => setIsDesktop(window.innerWidth > 992);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleHover = (img) => {
    if (isDesktop) {
      setActiveImage(img);
    }
  };

  return (
    <section className="about-section pt-5" data-bg="black" id="about">
      <div className="container-xxl">
        {/* --- Stats Header (Omitted for brevity, keep your existing code here) --- */}

        <div className="row g-5 mt-4">
          {/* Left Column: Service List */}
          <div className="col-lg-6">
            <div className="row g-0 service-grid">
              {servicesData.map((service, index) => (
                <div
                  key={index}
                  className="col-md-6 service-item p-4"
                  onMouseEnter={() => handleHover(service.image)}
                >
                  <div className="service-icon-wrapper mb-3 d-flex justify-content-center justify-content-lg-start">
                    <img src={service.icon} alt={service.title} className="service-geometric-icon" />
                  </div>
                  <h6 className="fw-bold mb-3 service-title d-flex justify-content-center justify-content-lg-start text-center text-lg-start">
                    {service.title}
                  </h6>
                  <p className="small text-muted mb-3 service-desc d-flex justify-content-center justify-content-lg-start text-center text-lg-start  ">
                    {service.desc}
                  </p>
                  {/* On Mobile/Tablet: Show the image directly under the description */}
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

          {/* Right Column: Dynamic Image (HIDDEN ON MOBILE/TABLET) */}
          {isDesktop && (
            <div className="col-lg-6">
              <div className="welding-img-wrapper shadow-lg position-relative" style={{ minHeight: '500px', overflow: 'hidden', borderRadius: '12px' }}>
                <AnimatePresence mode="popLayout">
                  <motion.img
                    key={activeImage}
                    src={activeImage}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="img-fluid h-100 w-100 object-fit-cover position-absolute top-0 start-0"
                    alt="Service Detail"
                  />
                </AnimatePresence>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default About;
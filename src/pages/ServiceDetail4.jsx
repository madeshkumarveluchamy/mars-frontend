import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Footer from "../components/common/Footer";
import "./ServiceDetail.css";

// Same images retained
import service123 from "../assets/service123.webp";
import service456 from "../assets/service456.webp";
import service789 from "../assets/service789.webp";
import Navbar from '../components/common/Navbar';

const ServiceDetail4 = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const capabilities = [
    { title: "TECHNICAL BLUEPRINTING", desc: "Developing precise, comprehensive technical drawings for end-to-end vehicle architecture." },
    { title: "FEA ANALYSIS", desc: "Finite Element Analysis to ensure structural integrity and safety under extreme operational loads." },
    { title: "AERODYNAMIC MODELING", desc: "Optimizing vehicle exterior design to reduce drag and improve fuel efficiency." },
    { title: "SYSTEM INTEGRATION", desc: "Seamlessly combining mechanical, electrical, and structural systems for high-performance builds." }
  ];

  const serviceLinks = [
    { title: "ENGINEERING EXCELLENCE", desc: "Bridging the gap between theoretical design and real-world vehicle performance." },
    { title: "SAFETY STANDARDS", desc: "Rigorous compliance checks to ensure all vehicle designs meet industry safety benchmarks." },
    { title: "INNOVATIVE ARCHITECTURE", desc: "Designing next-generation transport frameworks for modern industrial demands." }
  ];

  return (
    <div className="service-detail-root">
      <Navbar />
      <section className="detail-hero" style={{ backgroundImage: `url('../../assets/service11.webp');` }}>
        <div className="overlay"></div>
        <h1 className="hero-title">VEHICLE ENGINEERING <br /> & DESIGN HUB</h1>
      </section>

      <section className="precision-section py-5">
        <div className="container">
         <div className="d-flex flex-column flex-lg-row justify-content-between align-items-center flex-wrap">
            <h2 className="title-text text-center text-md-start" style={{ fontSize: '2rem', fontWeight: 'bold' }}>
              ENGINEERING SUPERIORITY FOR<br />NEXT-GEN TRANSPORT
            </h2>
            <div className="btn-container">
            <button className="blog-swap-FAQ" onClick={() => window.location.href = '/contact'}>
              <div className="arrow">→</div>
              <div className="text">CONTACT US</div>
            </button>
          </div>
          </div>

          <div className="row">
            <div className="col-lg-6">
              <p className="mb-3 text-black maindes">End-to-end technical blueprinting, FEA analysis, and aerodynamic modeling for next-generation transport solutions. We combine advanced engineering principles with innovative design to push the boundaries of what is possible in vehicle construction.</p>
              <img src={service123} className="img-fluid w-100 rounded" alt="Engineering" />
            </div>

            <div className="col-lg-6">
              <div className="row g-2 mb-4">
                <div className="col-6"><img src={service456} className="img-fluid w-100 rounded" alt="Engineering Detail" /></div>
                <div className="col-6"><img src={service789} className="img-fluid w-100 rounded" alt="Engineering Service" /></div>
              </div>
              
              <p className="service-desc-text">
                Our design hub focuses on precision, safety, and performance, ensuring your vehicle projects are built on a foundation of solid engineering and forward-thinking design.
              </p>
              
              <div className="service-links">
                {serviceLinks.map((item, index) => (
                  <div key={index} className="service-item" onClick={() => setActiveIndex(activeIndex === index ? null : index)}>
                    <motion.div whileHover={{ x: 5 }} className="d-flex justify-content-between align-items-center">
                      <h5 className="mb-0">{item.title}</h5>
                      <motion.span animate={{ rotate: activeIndex === index ? 90 : 0 }}>↗</motion.span>
                    </motion.div>
                    <AnimatePresence>
                      {activeIndex === index && (
                        <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}>
                          <p className="small text-muted mt-2 mb-0">{item.desc}</p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="capabilities-bg py-5">
        <div className="container">
          <h2 className="text-center mb-2">OUR CAPABILITIES</h2>
          <p className="text-center mb-5">High-precision engineering and design services:</p>
          {capabilities.map((item, i) => (
            <motion.div 
              key={i} 
              className="cap-row"
              whileHover={{ backgroundColor: "#000", color: "#fff" }} 
              transition={{ duration: 0.3 }}
            >
              <h4>{item.title}</h4>
              <p>{item.desc}</p>
              <span>↗</span>
            </motion.div>
          ))}
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default ServiceDetail4;
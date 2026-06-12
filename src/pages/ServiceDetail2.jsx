import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Footer from "../components/common/Footer";
import "./ServiceDetail.css";
import "./ServiceDetail1";

// Original images-ai retain pannirukken
import service123 from "../assets/service123.webp";
import service456 from "../assets/service456.webp";
import service789 from "../assets/service789.webp";
import Navbar from '../components/common/Navbar';

const ServiceDetail2 = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const capabilities = [
    { title: "HYDRAULIC RETROFITTING", desc: "Upgrading aging hydraulic systems with modern, high-pressure components for better control and efficiency." },
    { title: "TELEMETRY INTEGRATION", desc: "Installing advanced sensor suites for real-time fleet monitoring and predictive maintenance tracking." },
    { title: "CARGO MANAGEMENT", desc: "Implementing modular, high-efficiency cargo units tailored for maximum space and safety." },
    { title: "SYSTEM OPTIMIZATION", desc: "Fine-tuning fleet hardware to reduce fuel consumption and extend operational lifespan." }
  ];

  const serviceLinks = [
    { title: "FLEET COMPLIANCE", desc: "Ensuring all modernization efforts meet the latest safety and environmental standards." },
    { title: "DATA-DRIVEN SERVICE", desc: "Utilizing performance analytics to drive fleet efficiency and reduce downtime." },
    { title: "LIFECYCLE EXTENSION", desc: "Strategy-focused upgrades designed to keep your assets working longer and harder." }
  ];

  return (
    <div className="service-detail-root">
      <Navbar />
      <section className="detail-hero" style={{ backgroundImage: `url('../../assets/service11.webp');` }}>
        <div className="overlay"></div>
        <h1 className="hero-title">FLEET MODERNIZATION <br /> SALES HUB</h1>
      </section>

      <section className="precision-section py-5">
        <div className="container">
         <div className="d-flex flex-column flex-lg-row justify-content-between align-items-center flex-wrap">
            <h2 className="title-text text-center text-md-start" style={{ fontSize: '2rem', fontWeight: 'bold' }}>
              MODERNIZING ASSETS FOR<br />NEXT-GEN EFFICIENCY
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
              <p className="mb-3 text-black maindes">Retrofitting aging fleets with modern hydraulic systems, telemetry, and high-efficiency cargo management units to ensure your operations remain competitive and efficient in a rapidly evolving industry.</p>
              <img src={service123} className="img-fluid w-100 rounded" alt="Fleet" />
            </div>

            <div className="col-lg-6">
              <div className="row g-2 mb-4">
                <div className="col-6"><img src={service456} className="img-fluid w-100 rounded" alt="Fleet Detail" /></div>
                <div className="col-6"><img src={service789} className="img-fluid w-100 rounded" alt="Fleet Service" /></div>
              </div>
              
              <p className="service-desc-text">
                Our modernization services focus on reliability, performance analytics, and long-term asset value, ensuring your fleet remains productive and compliant.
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
          <p className="text-center mb-5">High-impact modernization services for superior performance:</p>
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

export default ServiceDetail2;
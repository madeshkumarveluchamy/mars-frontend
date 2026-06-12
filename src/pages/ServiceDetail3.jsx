import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Footer from "../components/common/Footer";
import "./ServiceDetail.css";

// Same images retained as per your request
import service123 from "../assets/service123.webp";
import service456 from "../assets/service456.webp";
import service789 from "../assets/service789.webp";
import Navbar from '../components/common/Navbar';

const ServiceDetail3 = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const capabilities = [
    { title: "3D CAD MODELING", desc: "Advanced digital prototyping to visualize and test structural integrity before physical production." },
    { title: "RAPID COMPONENT TESTING", desc: "Stress-testing prototypes to ensure durability under real-world industrial conditions." },
    { title: "BESPOKE MECHANICAL PARTS", desc: "Custom-engineered components designed to meet highly specific operational requirements." },
    { title: "ITERATIVE DESIGN", desc: "Continuous refinement of designs based on performance data and client feedback." }
  ];

  const serviceLinks = [
    { title: "PRECISION MODELING", desc: "Transforming concepts into accurate 3D specifications for high-performance fabrication." },
    { title: "STRUCTURAL VALIDATION", desc: "Rigorous analysis to ensure every prototype meets safety and performance standards." },
    { title: "FAST TURNAROUND", desc: "Efficient prototyping workflows to accelerate your product development lifecycle." }
  ];

  return (
    <div className="service-detail-root">
      <Navbar/>
      <section className="detail-hero" style={{ backgroundImage: `url('../../assets/service11.webp');` }}>
        <div className="overlay"></div>
        <h1 className="hero-title">INDUSTRIAL <br /> PROTOTYPING INQUIRY</h1>
      </section>

      <section className="precision-section py-5">
        <div className="container">
         <div className="d-flex flex-column flex-lg-row justify-content-between align-items-center flex-wrap">
            <h2 className="title-text text-center text-md-start" style={{ fontSize: '2rem', fontWeight: 'bold' }}>
              RAPID PROTOTYPING FOR<br />BESPOKE MECHANICAL PARTS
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
              <p className="mb-3 text-black maindes">Rapid 3D modeling and structural prototyping for specialized vehicle components and bespoke mechanical parts. We bridge the gap between design concepts and industrial-grade reality.</p>
              <img src={service123} className="img-fluid w-100 rounded" alt="Prototyping" />
            </div>

            <div className="col-lg-6">
              <div className="row g-2 mb-4">
                <div className="col-6"><img src={service456} className="img-fluid w-100 rounded" alt="Prototype Detail" /></div>
                <div className="col-6"><img src={service789} className="img-fluid w-100 rounded" alt="Prototype Service" /></div>
              </div>
              
              <p className="service-desc-text">
                Our prototyping process ensures that every mechanical part is tested, verified, and perfectly optimized for your specific operational challenges.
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
          <p className="text-center mb-5">High-impact prototyping services for rapid development:</p>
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

export default ServiceDetail3;
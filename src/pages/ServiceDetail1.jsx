import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Footer from "../components/common/Footer";
import "./ServiceDetail.css";


import service123 from "../assets/service123.webp";
import service456 from "../assets/service456.webp";
import service789 from "../assets/service789.webp";
import Navbar from '../components/common/Navbar';

const ServiceDetail1 = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const capabilities = [
    { title: "AEROSPACE GRADE MATERIALS", desc: "We construct structural components using high-strength,\naerospace-grade steel to maximize durability and weight efficiency." },
    { title: "LASER CUT PRECISION", desc: "Every component is manufactured using laser-cutting technology,\nensuring perfect fitment and structural integrity for every project." },
    { title: "HEAVY-DUTY WELDING", desc: "Our team specializes in complex, heavy-duty structural welding,\nproviding the backbone for specialized vehicle builds and modifications." },
    { title: "CUSTOM CHASSIS MODIFICATION", desc: "We provide expert chassis modification services tailored to your\nspecific operational needs." }
  ];

  const serviceLinks = [
    { title: "SAFETY FIRST", desc: "With expertise, collaboration, and persistence, we empower clients to overcome obstacles, optimize performance, and achieve tangible results, creating inspiring success stories." },
    { title: "SUSTAINABLE PRACTICES", desc: "We prioritize eco-friendly manufacturing, reducing waste and energy consumption to ensure a greener future." },
    { title: "INNOVATIVE SOLUTIONS", desc: "We leverage cutting-edge technology to solve complex structural challenges." }
  ];

  return (
    <div className="service-detail-root">
      <Navbar />  
      <section className="detail-hero" style={{ backgroundImage:  `url('../../assets/service11.webp');` }}>
        <div className="overlay.maintit"></div>
        <h1 className="hero-title ">CUSTOM BODY <br /> FABRICATION HUB</h1>
      </section>

      <section className="precision-section py-5">
        <div className="container">
          <div className="d-flex flex-column flex-lg-row justify-content-between align-items-center flex-wrap">
            <h2 className="title-text text-center text-md-start" style={{ fontSize: '18px', fontWeight: 'bold' }}>
              PRECISION ENGINEERING FOR<br />HEAVY-DUTY APPLICATIONS
            </h2>
            <div className="btn-container">
            <button className="blog-swap-FAQ" onClick={() => window.location.href = '/contact'}>
  <div className="arrow">→</div>
  <div className="text">CONTACT US</div>
</button>
</div>        
  </div>

          <div className="row">
  <div className="col-lg-6 ">
    <p className="mb-3 text-black compact-text maindes">
      At our Detroit-based facility, we specialize in advanced structural fabrication 
      designed to meet the most demanding industrial requirements. We bridge the gap 
      between heavy-duty necessity and aerospace-level precision to ensure your 
      equipment performs under the harshest conditions.
    </p>
    <img src={service123} className="img-fluid w-100 rounded" alt="Welding" />
  </div>


            <div className="col-lg-6">
              <div className="row g-2 mb-4">
                <div className="col-6"><img src={service456} className="img-fluid w-100 rounded" alt="Welder" /></div>
                <div className="col-6"><img src={service789} className="img-fluid w-100 rounded" alt="Service" /></div>
              </div>
              
              {/* Original Code-la intha line-ai mattrum */}
<p className="service-desc-text maindes">
  Our services focus on safety, sustainability, and innovation, combining 
  expertise, technology, and strategy to deliver efficient, responsible 
  energy solutions that meet client needs and support long-term goals.
</p>
              <div className="service-links">
                {serviceLinks.map((item, index) => (
                  <div key={index} className="service-item" onClick={() => setActiveIndex(activeIndex === index ? null : index)}>
                    <motion.div whileHover={{ x: 5 }} className="d-flex justify-content-between align-items-center">
                      <h5 className="mb-0">{item.title}</h5>
                      <motion.span animate={{ rotate: activeIndex === index ? 90 : 0 }}>
                        {index === 0 ? "🡢" : "🡢"}
                      </motion.span>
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
          <h2 className="text-center mb-2 maintit">OUR CAPABILITIES</h2>
          <p className="text-center mb-5 mainsub">We utilize cutting-edge manufacturing processes to deliver robust, high-performance results:</p>
          {capabilities.map((item, i) => (
            <motion.div 
  key={i} 
  className="cap-row"
  whileHover={{ backgroundColor: "#ffffff", color: "#000000" }}
  transition={{ duration: 0.3 }}
>
 <h4 class="title-with-arrow">
  {item.title} 
  <span class="arrow-mobile">↗</span> </h4>
<p>{item.desc}</p>
<span class="arrow-desktop">↗</span>
</motion.div>
          ))}
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default ServiceDetail1;
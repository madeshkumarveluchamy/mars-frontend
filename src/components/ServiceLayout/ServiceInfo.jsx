import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom'; // Link import panniruken
import "./css/ServiceInfo.css";
import serviceicon1 from "../../assets/serviceicon1.webp";
import serviceicon2 from "../../assets/serviceicon2.webp";
import serviceicon3 from "../../assets/serviceicon3.webp";
import serviceicon4 from "../../assets/serviceicon4.webp";

const ServiceInfo = () => {
  const infoData = [
    { id: 1, title: "Custom Body Fabrication", subtitle: "HUB", iconImg: serviceicon1, details: "88 Forge Heavy-duty structural welding and chassis modification using aerospace-grade steel and laser-cut precision components., Industrial Zone 4 Detroit, MI 48201, USA", linkText: "Explore On Service", linkSymbol: "↗" },
    { id: 2, title: "Fleet Modernization", subtitle: "SALES", iconImg: serviceicon2, details: "Retrofitting aging fleets with modern hydraulic systems, telemetry, and high-efficiency cargo management units.", linkText: "Explore Services", linkSymbol: "↗" },
    { id: 3, title: "Industrial Prototyping", subtitle: "INQUIRY", iconImg: serviceicon3, details: "Rapid 3D modeling and structural prototyping for specialized vehicle components and bespoke mechanical parts.", linkText: "Explore Services", linkSymbol: "↗" },
    { id: 4, title: "Vehicle Engineering & Design", subtitle: "HUB", iconImg: serviceicon4, details: "End-to-end technical blueprinting, FEA analysis, and aerodynamic modeling for next-generation transport solutions.", linkText: "Explore Services", linkSymbol: "↗" },
  ];

  return (
    <section className="bg-white border-top border-bottom">
      <div className="container py-5">
        <div className="row g-0">
          {infoData.map((item, index) => (
            <div key={item.id} className="col-12 col-md-6 col-lg-3 contact-info-col">
              <motion.div 
                className="p-5 h-100 d-flex flex-column text-center text-md-start"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2 }}
                viewport={{ once: true }}
              >
                <div className="contact-icon-wrapper mb-4">
                  <img src={item.iconImg} alt={item.title} className="contact-icon-img" />
                </div>
                
                <h3 className="contact-info-title text-uppercase mb-3">
                  {item.title} <br /> {item.subtitle}
                </h3>
                
                <div className='d-flex justify-content-center justify-content-md-start'>
                  <p className="contact-info-details mb-4 text-center text-md-start">
                    {item.details}
                  </p>
                </div>

                <div className="mt-auto">
                  {/* INGA THAAN DYNAMIC LINK ADD PANNIRUKKEN */}
                  <Link to={`/service-detail/${item.id}`} className="contact-info-link text-uppercase fw-bold text-decoration-none">
                    {item.linkText} <span className="ms-1">{item.linkSymbol}</span>
                  </Link>
                </div>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServiceInfo;
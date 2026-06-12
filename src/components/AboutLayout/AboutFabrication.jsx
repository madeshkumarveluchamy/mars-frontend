import React from 'react';
import './css/AboutFabrication.css';
// Unga images a inga import pannikonga
import img1 from "../../assets/crosswelding.webp"; 
import img2 from "../../assets/alloy.webp";
import img3 from "../../assets/service11.webp";
import img4 from "../../assets/mission.webp";
import img5 from "../../assets/aboutchangeimg2.webp";

const FabricationProtocol = () => {
  const protocolData = [
    {
      id: "01",
      title: "LASER CUTTING",
      desc: "Precision-guided CNC fiber lasers ensuring sub-millimeter accuracy.",
      linkText: "EXPLORE CUTTING",
      img: img1
    },
    {
      id: "02",
      title: "WELDING & RIGGING",
      desc: "Certified master welders utilizing TIG and MIG techniques.",
      linkText: "MEET OUR TEAM",
      img: img2
    },
    {
      id: "03",
      title: "DIGITAL DESIGN",
      desc: "High-fidelity CAD modeling and stress-testing simulations.",
      linkText: "SEE OUR PROCESS",
      img: img3
    },
    {
      id: "04",
      title: "PROTECTIVE COATING",
      desc: "Industrial-grade epoxy and thermal-fused powder coatings.",
      linkText: "EXPLORE SERVICES",
      img: img4
    },
    {
      id: "05",
      title: "QA/QC AUDIT",
      desc: "Multi-stage inspection protocol covering structural load and finishing.",
      linkText: "VIEW STANDARDS",
      img: img5
    }
  ];

  // Card UI a render panna oru simple helper function
  const renderCard = (item) => (
    <div className="minimal-card">
      {/* Top Image Section */}
      <div className="card-image-wrapper">
        <img src={item.img} alt={item.title} loading="lazy" />
        <span className="step-num-overlay maindes">{item.id}</span>
      </div>
      
      {/* Bottom Content Section */}
      <div className="card-content-bottom">
        <h4 className="minimal-title mainsub">{item.title}</h4>
        <p className="minimal-desc maindes">{item.desc}</p>
        <div className="minimal-link maindes">{item.linkText}</div>
      </div>
    </div>
  );

  return (
    <section className="benefits-section pb-4">
      <div className="container">
         
        {/* Section Title */}
        <div className="row mb-1 mt-3 text-center">
          <div className="col-12">
            <h2 className="protocol-main-title text-black">THE FABRICATION PROTOCOL</h2>
          </div>
        </div>

        {/* 5-Column Staggered Grid Container */}
        <div className="benefits-grid-container pt-4">
          <div className="custom-staggered-grid">
            
            {/* --- ROW 1 --- */}
            <div className="grid-cell empty-cell"></div>
            <div className="grid-cell card-cell">
              {renderCard(protocolData[0])}
            </div>
            <div className="grid-cell empty-cell"></div>
            <div className="grid-cell card-cell">
              {renderCard(protocolData[1])}
            </div>
            <div className="grid-cell empty-cell"></div>

            {/* --- ROW 2 --- */}
            <div className="grid-cell card-cell">
              {renderCard(protocolData[2])}
            </div>
            <div className="grid-cell empty-cell crosshair-target"></div>
            <div className="grid-cell card-cell">
              {renderCard(protocolData[3])}
            </div>
            <div className="grid-cell empty-cell"></div>
            <div className="grid-cell card-cell">
              {renderCard(protocolData[4])}
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};

export default FabricationProtocol;
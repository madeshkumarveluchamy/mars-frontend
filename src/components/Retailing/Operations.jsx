import React from 'react';
import './css/Operations.css';

// --- IMPORT YOUR MAIN IMAGE ASSET ---
import cargoImg from '../../assets/Herooframe.webp';

const CargoSolutions = () => {
  const workflowSteps = [
    { num: "01", title: "CONSULTATION", desc: "Expert analysis of your fleet needs to determine the perfect body type and specifications." },
    { num: "02", title: "ENGINEERING", desc: "Customizing our engineered modular components to integrate perfectly with your specific chassis." },
    { num: "03", title: "INTEGRATION", desc: "Precisely manufactured components are assembled and fitted with your specific equipment and systems." },
    { num: "04", title: "DEPLOYMENT", desc: "Final quality control and rigorous testing to deliver your retail-ready, fully-functional asset." }
  ];

  return (
    <section className="cargo-solutions-section bg-white text-dark" id="solutions">
      <div className="container-fluid cargo-fluid-holder px-3 px-sm-4 px-md-5">
        
        {/* ================= TOP HEADER HEADER BLOCK ================= */}
        <div className="text-center cargo-top-header mx-auto mb-5">
          <p className="cargo-mini-badge text-uppercase tracking-widest mt-3 mb-2 inter-font fw-bold mainsub">
            Precision Manufacturing For Cargo Solutions
          </p>
          <h2 className="cargo-main-headline fw-bold text-uppercase inter-font m-0 inter-font maintit">
            Unlimited Configurations. Uncompromising Durability
          </h2>
          <p className="cargo-top-subdesc mx-auto hanken-grotesk-font fw-normal text-muted mt-2 inter-font maindes">
            From rugged containers to custom truck bodies, we provide the ultimate in functional design and robust construction. Engineered to elevate your fleet, optimized for maximum payload and safety. Your unique configuration, built to last.
          </p>
        </div>

        {/* ================= CENTER SHOWCASE MATRIX ROW ================= */}
        <div className="row align-items-center g-4 g-lg-5 mb-5 cargo-middle-showcase">
          
          {/* LEFT COLUMN: HIGH-RES RUGGED VEHICLE IMAGE BLOCK */}
          <div className="col-12 col-lg-6 cargo-image-engine-col">
            <div className="cargo-showcase-img-wrapper rounded-2 overflow-hidden shadow-sm">
              <img 
                src={cargoImg} 
                alt="MARS Automotive premium industrial cargo container truck manufacturing bay" 
                className="w-100 h-100 object-fit-cover"
              />
            </div>
          </div>

          {/* RIGHT COLUMN: CORE VALUES CHECK LIST + CTA CAPSEL BUTTON */}
          <div className="col-12 col-lg-6 cargo-content-engine-col ps-lg-5">
            <h3 className="why-choose-title fw-bold text-uppercase inter-font mb-3 inter-font mainsub">Why Choose us?</h3>
            <p className="why-choose-subtext  text-muted mb-4 inter-font maindes" >
              We help businesses grow by combining strategy with innovative tools. Get a quote.
            </p>

            {/* INTEGRATED ARCHITECTURAL LIST SEGMENTS */}
            <ul className="cargo-features-checklist p-0 mb-4 d-flex flex-column gap-3 inter-font  maindes">
              <li className="d-flex align-items-center gap-3 inter-font fw-semibold  maindes">
                <span className="check-marker-icon">✓</span> Pre-built bodies for every need
              </li>
              <li className="d-flex align-items-center gap-3 inter-font fw-semibold  maindes">
                <span className="check-marker-icon">✓</span> Durable materials and techniques
              </li>
              <li className="d-flex align-items-center gap-3 inter-font fw-semibold  maindes">
                <span className="check-marker-icon">✓</span> Retail-ready for fast deployment
              </li>
              <li className="d-flex align-items-center gap-3 inter-font fw-semibold  maindes">
                <span className="check-marker-icon">✓</span> Focused on lasting performance
              </li>
              <li className="d-flex align-items-center gap-3 inter-font fw-semibold  maindes">
                <span className="check-marker-icon">✓</span> Designs that reflect your business
              </li>
            </ul>

            {/* THE SIGNATURE CAPSULE OVERLAP SLIDE BUTTON */}
            <div className="cargo-action-holder mt-4">
              <button className="btn cargo-retail-sales-btn d-inline-flex align-items-center gap-3 text-capitalize inter-font fw-bold  maindes">
                Contact Retail Sales
                <span className="cargo-arrow-circle d-flex align-items-center justify-content-center">
                  ➔
                </span>
              </button>
            </div>
          </div>

        </div>

        {/* ================= BOTTOM PIPELINE STEPS GRID HORIZONTAL ================= */}
        <div className="cargo-bottom-workflow-grid border-top">
          <div className="row g-4 justify-content-center">
            {workflowSteps.map((step, idx) => (
              <div key={idx} className="col-12 col-sm-6 col-md-3 workflow-step-card-col p-0 p-lg-3">
                <div className="workflow-step-card text-center d-flex flex-column align-items-center px-3">
                  
                  {/* Outer circle with absolute index text numbers layer */}
                  <div className="workflow-number-badge-sphere d-flex align-items-center justify-content-center position-relative mb-4">
                    <span className="inner-badge-dot-index position-absolute inter-font">{step.num}</span>
                  </div>

                  <h5 className="workflow-step-title fw-bold text-uppercase inter-font mb-2 inter-font mainsub">{step.title}</h5>
                  <p className="workflow-step-desc m-0 hanken-grotesk-font text-muted fw-normal inter-font  maindes">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default CargoSolutions;
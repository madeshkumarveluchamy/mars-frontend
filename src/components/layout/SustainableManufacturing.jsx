import React, { useState } from "react";
import "./css/SustainableManufacturing.css";

// Assets imports
import img1 from "../../assets/brighttruckbackground.webp";
import img2 from "../../assets/crosswelding.webp";
import img3 from "../../assets/heropagetruck.webp";
import img4 from "../../assets/truck4.webp";
import img5 from "../../assets/truck5.webp";
import img6 from "../../assets/truck6.webp";
import img7 from "../../assets/truck7.webp";

const SustainableManufacturing = () => {
  const [active, setActive] = useState(null);
  const [pauseOrbit, setPauseOrbit] = useState(false);

  const orbitalImages = [
    { img: img1, name: "Alan", city: "Madurai", desc: "The precision of their robotic welding is unmatched. Our vehicle bodies feel incredibly solid.", rating: 5 },
    { img: img2, name: "Peter Janson", city: "Coimbatore", desc: "Industrial strength at its best! MARS delivered a custom heavy vehicle body that handles extreme loads.", rating: 5 },
    { img: img3, name: "Ravi", city: "Chennai", desc: "Exceptional container engineering. The panel insulation works perfectly for our temperature-sensitive cargo.", rating: 5 },
    { img: img4, name: "Milton", city: "Trichy", desc: "Highly impressed with the truck assembly line. The turnaround time was quick and professional.", rating: 5 },
    { img: img5, name: "Andruce", city: "Salem", desc: "Their automated fabrication process has significantly improved our fleet's reliability.", rating: 5 },
    { img: img6, name: "Manikam", city: "Erode", desc: "Top-tier servicing and inspection. They catch the smallest details during maintenance.", rating: 5 },
    { img: img7, name: "Angelina", city: "Tirunelveli", desc: "A truly modern manufacturing facility. Their team provided practical solutions with great care.", rating: 5 }
  ];

  return (
    <section className="sustainable-section">
      <div className="container orbital-container">
        <div className="center-content text-center">
          <p className="subtitle">SUSTAINABLE MANUFACTURING</p>
          <h2 className="main-title">BUILT WITH PRECISION <br /> DELIVERED WITH SAFETY AND STRENGTH</h2>
          <button className="drive-btn blog-swap-sustain">
            <span className="arrow-sustain">→</span>
            <span className="text-sustain">DRIVE INNOVATION</span>
          </button>
        </div>

        <div className={`orbit-wrapper-main ${pauseOrbit ? "pause-orbit" : ""}`}>
          {orbitalImages.map((item, index) => (
            <div
              key={index}
              className={`orbit-item ${active === index ? "active" : ""}`}
              style={{ "--index": index, "--total": orbitalImages.length }}
              onClick={() => {
                setActive(index);
                setPauseOrbit(true);
                setTimeout(() => { setActive(null); setPauseOrbit(false); }, 2000);
              }}
            >
              <div className="stabilizer">
                <img src={item.img} alt="mars" className="orbit-img" />
                <div className="view-overlay">VIEW</div>
                <div className="orbit-contents">
                  <div className="d-flex align-items-baseline gap-2 mb-1">
                    <div className="orbit-name">{item.name}</div>
                    <span className="orbit-city">| {item.city}</span>
                  </div>
                  <div className="star-rating mb-2">★★★★★</div>
                  <p>{item.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SustainableManufacturing;
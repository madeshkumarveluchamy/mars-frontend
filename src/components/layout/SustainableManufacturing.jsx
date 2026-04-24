import React, { useState } from "react";
import "./css/SustainableManufacturing.css";

// Assets imports (ungethu matheriye vachukonga)
import img1 from "../../assets/brighttruckbackground.png";
import img2 from "../../assets/crosswelding.png";
import img3 from "../../assets/heropagetruck.png";
import img4 from "../../assets/truck4.png";
import img5 from "../../assets/truck5.png";
import img6 from "../../assets/truck6.png";
import img7 from "../../assets/truck7.png";

const SustainableManufacturing = () => {

const [active,setActive] = useState(null)
const [pauseOrbit,setPauseOrbit] = useState(false)

const orbitalImages = [
  { 
    img: img1, 
    name: "Alan", 
    desc: "The precision of their robotic welding is unmatched. Our vehicle bodies feel incredibly solid, and the build quality exceeds all our safety standards.", 
    rating: 5 
  },
  { 
    img: img2, 
    name: "Peter Janson", 
    desc: "Industrial strength at its best! MARS delivered a custom heavy vehicle body that handles extreme loads daily without any structural wear or tear.", 
    rating: 5 
  },
  { 
    img: img3, 
    name: "Ravi", 
    desc: "Exceptional container engineering. The panel insulation works perfectly for our temperature-sensitive cargo, and the overall finish is very professional.", 
    rating: 5  
  },
  { 
    img: img4, 
    name: "Milton", 
    desc: "Highly impressed with the truck assembly line. The turnaround time was quick, but they didn't compromise a bit on the durability or engineering details.", 
    rating: 5  
  },
  { 
    img: img5, 
    name: "Andruce", 
    desc: "Their automated fabrication process has significantly improved our fleet's reliability. The chassis integration is seamless and built for long-term use.", 
    rating: 5  
  },
  { 
    img: img6, 
    name: "Manikam", 
    desc: "Top-tier servicing and inspection. They catch the smallest details during maintenance, ensuring our heavy vehicles stay on the road without breakdowns.", 
    rating: 5  
  },
  { 
    img: img7, 
    name: "Angelina", 
    desc: "A truly modern manufacturing facility. Their team provided practical solutions for our complex technical requirements with great precision and care.", 
    rating: 5  
  }
];

return(

<section className="sustainable-section">

<div className="container orbital-container">

{/* CENTER CONTENT */}

<div className="center-content text-center">

<p className="subtitle">
SUSTAINABLE MANUFACTURING
</p>

<h2 className="main-title">

BUILT WITH PRECISION <br/>
DELIVERED WITH SAFETY AND STRENGTH

</h2>

<button className="drive-btn blog-swap-sustain">

<span className="arrow-sustain">→</span>
<span className="text-sustain">DRIVE INNOVATION</span>

</button>

</div>


{/* ORBIT WRAPPER */}

<div className={`orbit-wrapper-main ${pauseOrbit ? "pause-orbit" : ""}`}>

{orbitalImages.map((item,index)=>{

return(

<div

key={index}

className={`orbit-item ${active === index ? "active" : ""}`}

style={{

"--index": index,
"--total": orbitalImages.length

}}

onClick={()=>{

setActive(index)
setPauseOrbit(true)

/* 2 seconds later orbit resume */

setTimeout(()=>{

setActive(null)
setPauseOrbit(false)

},1000)

}}

>

<div className="stabilizer">

<img
src={item.img}
alt="mars manufacturing"
className="orbit-img"
/>

<div className="view-overlay">

VIEW

</div>

<div className="orbit-contents">
{/* Star Rating Section */}
 
  <div className="fw-bold text-white orbit-name">{item.name}</div>
  <div className="star-rating mb-lg-2" >
    {[...Array(5)].map((_, index) => (
      <span key={index} className="star-filled" style={{ color: "#FFD700", fontSize: "1.2rem" }}>
        ★
      </span>
    ))}
  </div>

  
  <p className="text-white small mb-0">{item.desc}</p>

</div>

</div>

</div>

)

})}

</div>

</div>

</section>

)

}

export default SustainableManufacturing
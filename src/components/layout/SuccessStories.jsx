import React from 'react';
import './css/SuccessStories.css'; 
import proffesionalwelder from "../../assets/proffesionalwelder.webp"
import heropagetruck from "../../assets/heropagetruck.webp"
import crosswelding from "../../assets/crosswelding.webp"

const SuccessStories = () => {
  const stories = [
    {
      img: proffesionalwelder,
      title: "TECHNOLOGY-DRIVEN SERVICES"
    },
    {
      img: heropagetruck,
      title: "ADVANCED TECHNOLOGY AND EXPERIENCE"
    },
    {
      img: crosswelding,
      title: "RESPONSIBLE AND INNOVATIVE SOLUTIONS"
    }
  ];

  return (
    /* This wrapper acts as the 'rail' for the sticky effect */
    <section className="success-outer-pin" data-bg="white">
      <div className="container-fluid px-md-5">
        <div className="row align-items-start locked-row">
          
          {/* LEFT SIDE: Pinned Title */}
          <div className="col-lg-4 pinned-sidebar1">
            <div className="sidebar-inner-content">
              <p className="text-uppercase small mb-4 text-secondary text-center text-lg-start mainsub">ENGINEERING SUCCESS STORIES</p>
              <h2 className="success-main-title text-center text-lg-start maintit">
                RELIABLE FABRICATION. <br />
                ENGINEERED WITH INTEGRITY, <br />
                SAFETY, AND INNOVATION.
              </h2>
            </div>
          </div>

          {/* CENTER: The Stacking Images */}
          <div className="col-lg-4 stacking-scroller">
            {stories.map((story, index) => (
              <div 
                key={index} 
                className="overlap-sticky-card" 
                style={{ top: '150px' }} // Depth offset
              >
                <div className="img-holder">
                  <img src={story.img} alt={story.title} className="img-fluid w-100" />
                </div>
                <div className="label-holder p-4 bg-cream text-black">
                  <p className="small fw-bold mb-0 text-uppercase text-center text-lg-start maindes">{story.title}</p>
                </div>
              </div>
            ))}
          </div>

          {/* RIGHT SIDE: Pinned Blog Box */}
          <div className="col-lg-4 pinned-sidebar text-center text-lg-start">
            <div className="blog-callout-locked p-4 bg-white text-black shadow-lg">
              <h6 className="fw-bold mb-2 text-center text-lg-start mainsub">WEEKLY ALIGNMENT TO ACHIEVE SHARED SUCCESS</h6>
              <p className="small text-muted mb-3 text-center text-lg-start maindes">
                The solutions offered were highly effective and tailored to our needs.
              </p>
              <div className='w-100 d-flex justify-content-center '>
              <button className="blog-swap-success p-1">
                <span className="arrow-success">→</span>
                <span className="text-successs">EXPLORE OUR BLOG</span>
              </button>
              </div> 
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default SuccessStories;
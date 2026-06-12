import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Settings, Cpu, Leaf } from 'lucide-react'; // Icons import
import { useNavigate } from 'react-router-dom';
import './css/Blog.css';

const Blog = () => {
   const [view, setView] = useState('listing');
 const [selectedPost, setSelectedPost] = useState(null);
 const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [view]);

  // --- Animation Variants (Intha variables thaan mela missing ah irunthathu) ---
  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
  };

  const containerVars = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const itemVars = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  };

  // --- Post Data ---
  const dossierPosts = [
    { id: 1, cat: 'FABRICATION', title: 'HIGH-TENSILE STEEL: WHY IT MATTERS FOR TIPPER BODIES', img: 'https://images.unsplash.com/photo-1519003722824-194d4455a60c?q=80&w=1000' },
    { id: 2, cat: 'LOAD_TEST', title: '20-TONNE CAPACITY TESTS: STRUCTURAL INTEGRITY ANALYSIS', img: 'https://images.unsplash.com/photo-1580674285054-bed31e145f59?q=80&w=1000' },
    { id: 3, cat: 'DESIGN', title: 'AERODYNAMIC TRUCK CABINS: REDUCING FUEL CONSUMPTION', img: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?q=80&w=1000' },
    { id: 4, cat: 'WELDING', title: 'MIG VS TIG: CHOOSING THE RIGHT WELD FOR CHASSIS EXTENSION', img: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?q=80&w=1000' },
    { id: 5, cat: 'HYDRAULICS', title: 'TIPPING MECHANISMS: PREVENTING HYDRAULIC FAILURE', img: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?q=80&w=1000' },
    { id: 6, cat: 'PAINTING', title: 'INDUSTRIAL GRADE ANTI-RUST COATING FOR LONG LIFE', img: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?q=80&w=1000' }
  ];

  const expandedPosts = [
    { id: 7, cat: 'LOGISTICS', title: 'SPECIALIZED CARRIERS FOR OVER-DIMENSIONAL CARGO (ODC)', img: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?q=80&w=1000' },
    { id: 8, cat: 'SAFETY', title: 'REAR UNDER-RUN PROTECTION DEVICES: NEW SAFETY NORMS',img: 'https://images.pexels.com/photos/29197844/pexels-photo-29197844.jpeg'},
    { id: 9, cat: 'CHASSIS', title: 'HEAVY-DUTY AXLE ALIGNMENT FOR MINING TRUCKS', img: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?q=80&w=1000' },
    { id: 10, cat: 'CUSTOM', title: 'STAINLESS STEEL TANKER FABRICATION FOR CHEMICALS', img: 'https://images.pexels.com/photos/2760243/pexels-photo-2760243.jpeg' },
    { id: 11, cat: 'MATERIAL', title: 'HARDOX WEAR PLATE: THE GOLD STANDARD FOR ROCK BODIES', img: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?q=80&w=1000' },
    { id: 12, cat: 'MAINTENANCE', title: 'TRUCK BODY MAINTENANCE: EXTENDING SERVICE LIFE BY 5 YEARS',img: 'https://images.pexels.com/photos/3807329/pexels-photo-3807329.jpeg' }
  ];

 const handleCardClick = (post) => {
  navigate(`/blog/${post.id}`, {
    state: { post }
  });
};

  return (
    <div className="mars-dossier-root">
 
      
      <div className="container-fluid px-md-5 py-5">
        <AnimatePresence mode="wait">
          {view === 'listing' ? (
            <motion.div 
              key="listing" 
              variants={containerVars}
              initial="hidden"
              animate="visible"
              exit={{ opacity: 0, scale: 0.95 }}
            >
              <motion.div className="dossier-header mb-5" variants={itemVars}>
                <div className="system-status mb-2">
                  <span className="dot pulse"></span> WORKSHOP: ACTIVE 
                  <span className="coords ms-4">UNIT: HEAVY_VEHICLE_FABRICATION</span>
                </div>
                <h1 className="dossier-title">MARS <span className="accent">ENGINEERING LOGS</span></h1>
                <p className="small text-white opacity-100">Building the backbones of the transportation industry.</p>
              </motion.div>

              <div className="row g-4 dossier-grid">
                {dossierPosts.map((post) => (
                  <div className="col-12 col-md-6 col-lg-4" key={post.id}>
                    <motion.div 
                      className="dossier-card" 
                      variants={itemVars}
                      whileHover={{ scale: 1.03, borderColor: '#ff5f38' }} 
                      onClick={() => handleCardClick(post)}
                    >
                      <div className="card-image" style={{ backgroundImage: `url(${post.img})` }}>
                        <div className="image-overlay"></div>
                      </div>
                      <div className="card-content">
                        <span className="card-tag text-cyan maindes">{post.cat}</span>
                        <h3 className="card-headline mainsub">{post.title}</h3>
                      </div>
                    </motion.div>
                  </div>
                ))}
              </div>

              {/* MISSION BANNER */}
              <motion.div 
                className="mission-banner mt-5 p-5"
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                style={{ 
                  backgroundImage: `linear-gradient(rgba(0,0,0,0.8), rgba(0,0,0,0.7)), url('https://vidyatec.com/wp-content/uploads/2022/12/oil-gas-operations-iraq-2022-04-07-03-14-27-utc-scaled.jpg')`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  border: '1px solid #ff5f38',
                  borderRadius: '15px',
                  color: '#fff'
                }}
              >
                <div className="system-status mb-2 maindes">FABRICATION_DIVISION_2026</div>
                <h2 className="banner-title maintit" style={{ fontWeight: '800' }}>THE FUTURE OF HEAVY LOAD LOGISTICS</h2>
                
                <div className="row banner-stats mt-4">
                  {[
                    { label: 'STEEL GRADE', val: 'IS 2062 / E250' },
                    { label: 'PAYLOAD CAP', val: '40 TONNES' },
                    { label: 'WELD QUALITY', val: 'X-RAY TESTED' },
                    { label: 'ACTIVE BUILDS', val: '24 UNITS' }
                  ].map((stat, i) => (
                    <div className="col-6 col-md-3" key={i}>
                      <h6 style={{ fontSize: '0.7rem', opacity: 0.7 }} className='mainsub'>{stat.label}</h6>
                      <p className="text-cyan maindes" style={{ fontWeight: '700' }}>{stat.val}</p>
                    </div>
                  ))}
                </div>

                <motion.button 
                  className="btn-scan mt-3"
                  whileHover={{ backgroundColor: "#ff5f38", color: "#fff", scale: 1.05 }}
                  onClick={() => navigate('/gallery')}
                  style={{ border: '1px solid #ff5f38', color: '#ff5f38', background: 'transparent', padding: '10px 25px' }}
                >
                  VIEW WORKSHOP GALLERY
                </motion.button>
              </motion.div>

              {/* INNOVATION CATEGORIES */}
              <section className="innovation-section mt-5">
                <h2 className="sec-title mb-5 text-center maintit">INNOVATION CATEGORIES</h2>
                <motion.div className="row g-4" variants={staggerContainer} initial="hidden" whileInView="visible">
                  {[
                    { title: "ENGINEERING INNOVATION", icon: <Settings size={32} />, desc: "Continuous design improvements for stronger vehicle bodies." },
                    { title: "ADVANCED TECHNOLOGY", icon: <Cpu size={32} />, desc: "Integrating modern machinery for precision performance." },
                    { title: "SUSTAINABLE MANUFACTURING", icon: <Leaf size={32} />, desc: "Transforming industry challenges into eco-friendly opportunities." }
                  ].map((item, i) => (
                    <div className="col-12 col-md-4" key={i}>
                      <motion.div className="innovation-card p-4" variants={fadeInUp} style={{ border: '1px solid #333', borderRadius: '10px' }}>
                        <div className="accent-orange mb-3">{item.icon}</div>
                        <h5 className='mainsub'>{item.title}</h5>
                        <p className="small opacity-75 maindes">{item.desc}</p>
                      </motion.div>
                    </div>
                  ))}
                </motion.div>
              </section>

              <div className="row g-4 dossier-grid mt-5 z-0">
                {expandedPosts.map((post) => (
                  <div className="col-12 col-md-6 col-lg-4" key={post.id}>
                    <motion.div className="dossier-card" variants={itemVars} whileHover={{ scale: 1.03, borderColor: '#ff5f38' }} onClick={() => handleCardClick(post)}>
                      <div className="card-image" style={{ backgroundImage: `url(${post.img})` }}></div>
                      <div className="card-content">
                        <span className="card-tag text-cyan maindes">{post.cat}</span>
                        <h3 className="card-headline mainsub">{post.title}</h3>
                      </div>
                    </motion.div>
                  </div>
                ))}
              </div>
            </motion.div>
          ) : (
            /* DETAIL VIEW */
          <motion.div 
            key="detail" 
            initial={{ opacity: 0, x: 50 }} 
            animate={{ opacity: 1, x: 0 }} 
            exit={{ opacity: 0, x: -50 }}
            className="detail-view-container"
          >
            <button onClick={() => setView('listing')} className="btn-back mb-4">
              ← BACK TO ENGINEERING HUB
            </button>
            
            <div className="row g-5">
              {/* Main Content Area */}
              <div className="col-lg-12">
                <span className="card-tag text-cyan mb-2 d-block">{selectedPost.cat} // REPORT_ID: #00{selectedPost.id}</span>
                <h1 className="text-uppercase dossier-title-detail" style={{ fontWeight: '900', fontSize: '2.5rem' }}>
                  {selectedPost.title}
                </h1>
                
                <div className="detail-meta d-flex gap-4 my-3 opacity-50 small">
                  <span>DATE: APRIL 2026</span>
                  <span>LOCATION: MARS_FAB_UNIT_01</span>
                  <span>STATUS: VERIFIED</span>
                </div>

                <motion.img 
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  src={selectedPost.img} 
                  className="img-fluid my-4 rounded shadow-lg" 
                  alt="Detail" 
                  style={{ width: '100%', maxHeight: '500px', objectFit: 'cover', border: '1px solid #333' }}
                />

                <div className="detail-description mt-4" style={{ lineHeight: '1.8', fontSize: '1.1rem', color: '#ccc' }}>
                  <p>
                    Mars Automotive Designers specialize in the precision fabrication of heavy-duty vehicle bodies. 
                    This specific engineering log focuses on our latest implementation of <strong>{selectedPost.title}</strong>, 
                    ensuring that every unit leaving our facility meets the rigorous demands of modern logistics and mining environments.
                  </p>
                  
                  <h4 className="mt-5 mb-3 text-white" style={{ borderLeft: '4px solid #ff5f38', paddingLeft: '15px' }}>
                    TECHNICAL SPECIFICATIONS & ANALYSIS
                  </h4>
                  <p>
                    Our approach integrates advanced CAD modeling with stress-testing simulations to identify potential 
                    structural weaknesses before the first weld is even struck. By utilizing high-grade materials and 
                    robotic-assisted fabrication, we achieve a level of durability that extends the service life of 
                    each vehicle by over 35% compared to industry standards.
                  </p>

                  <div className="specs-grid row my-5 g-4">
                    <div className="col-md-6">
                      <div className="p-3" style={{ background: '#111', border: '1px solid #222' }}>
                        <h6 className="accent mb-2">STRUCTURAL INTEGRITY</h6>
                        <p className="small m-0">X-ray verified weld joints with 100% penetration tracking.</p>
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="p-3" style={{ background: '#111', border: '1px solid #222' }}>
                        <h6 className="accent mb-2">PAYLOAD OPTIMIZATION</h6>
                        <p className="small m-0">Lightweight chassis design without compromising on load-bearing capacity.</p>
                      </div>
                    </div>
                  </div>

                  <p>
                    Furthermore, the integration of <em>{selectedPost.cat}</em> protocols ensures that we remain compliant 
                    with the latest international safety regulations. Our quality control team monitors every stage 
                    of the build, from raw material inspection to the final protective coating application.
                  </p>
                </div>
              </div>

              {/* Sidebar Info */}

            </div>
          </motion.div>
          )}
        </AnimatePresence>
      </div>

     {/* --- NEW FOOTER SECTION --- */}
     
    
</div>
  );
};

export default Blog;
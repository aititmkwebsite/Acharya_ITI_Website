import { useEffect, useState } from 'react'
import { BrowserRouter, Routes, Route, Link, useParams } from 'react-router-dom'
import './App.css'


const trades = [
  {
    name: 'Electronics Mechanic',
    slug: 'electronics-mechanic',
    image: '/images/electronics-lab.png',
    icon: '⚡',
    description:
      'Electronics Mechanic is a two-year technical training course covering electronic components, circuits, instruments, equipment testing, maintenance and troubleshooting.',
    duration: '2 Years',
    eligibility: 'SSLC (10th Standard) Pass',
    practicalTraining: [
      'Identification and testing of electronic components',
      'Assembly and testing of electronic circuits',
      'Use of electronic measuring instruments',
      'Testing and troubleshooting of electronic equipment',
      'Basic maintenance and repair practices',
    ],
    skills: [
      'Understanding electronic components and circuits',
      'Electronic circuit testing',
      'Measurement and testing instruments',
      'Fault identification and troubleshooting',
      'Electronic equipment maintenance',
    ],
    careerOpportunities: [
      'Electronics Technician',
      'Electronic Equipment Service Technician',
      'Maintenance Technician',
      'Testing and Repair Technician',
    ],
  },
  {
    name: 'Fitter',
    slug: 'fitter',
    image: '/images/fitter-workshop.png',
    icon: '⚙️',
    description:
      'Fitter is a two-year technical training course covering mechanical fitting, measurement, marking, cutting, drilling, assembly and workshop practices.',
    duration: '2 Years',
    eligibility: 'SSLC (10th Standard) Pass',
    practicalTraining: [
      'Marking and measuring of engineering components',
      'Filing, cutting, drilling and fitting operations',
      'Use of precision measuring instruments',
      'Assembly and dismantling of mechanical components',
      'Workshop safety and maintenance practices',
    ],
    skills: [
      'Mechanical fitting operations',
      'Precision measurement',
      'Marking and cutting operations',
      'Drilling and assembly techniques',
      'Reading engineering drawings',
    ],
    careerOpportunities: [
      'Fitter',
      'Assembly Technician',
      'Maintenance Technician',
      'Mechanical Workshop Technician',
    ],
  },
  {
    name: 'Turner',
    slug: 'turner',
    image: '/images/turner-workshop.png',
    icon: '🔧',
    description:
      'Turner is a two-year technical training course covering lathe machine operations, machining processes, precision measurement and manufacturing practices.',
    duration: '2 Years',
    eligibility: 'SSLC (10th Standard) Pass',
    practicalTraining: [
      'Introduction to lathe machines and their operations',
      'Turning, facing and taper turning operations',
      'Drilling, boring and threading operations',
      'Use of precision measuring instruments',
      'Machining of components as per engineering drawings',
    ],
    skills: [
      'Lathe machine operations',
      'Machining fundamentals',
      'Precision measurement of components',
      'Reading engineering drawings',
      'Workshop safety practices',
    ],
    careerOpportunities: [
      'Turner',
      'Lathe Machine Operator',
      'Machinist Assistant',
      'Production Workshop Technician',
    ],
  },
]



function Header() {
  return (
    <header className="navbar">
      <Link to="/" className="brand">
        <img
          src="/acharya-logo.png"
          alt="Acharya ITI Logo"
          className="brand-logo"
        />
        <div>
          <h2>ACHARYA ITI</h2>
          <span>TUMKUR, KARNATAKA</span>
        </div>
      </Link>

      <nav>
        <Link to="/">Home</Link>
        <a href="/#about">About Us</a>
        <a href="/#trades">Our Trades</a>
        <a href="/#facilities">Facilities</a>
        <a href="/#gallery">Gallery</a>
        <a href="/#admissions">Admissions</a>
        <a href="/#contact">Contact</a>
      </nav>
    </header>
  )
}


function TradePage() {
  const { tradeSlug } = useParams()
  const trade = trades.find((item) => item.slug === tradeSlug)

  if (!trade) {
    return (
      <main className="section">
        <h2>Trade not found</h2>
        <Link to="/">Return to Home</Link>
      </main>
    )
  }

  return (
    <main>
      <section
        className="trade-hero"
        style={{
          backgroundImage: `linear-gradient(rgba(9,35,65,.85), rgba(9,35,65,.65)), url(${trade.image})`,
        }}
      >
        <span className="section-label">ACHARYA ITI, TUMKUR</span>
        <h1>{trade.name}</h1>
        <p>Technical Education and Practical Skill Development</p>
        <Link to="/#trades" className="primary-button">
          VIEW ALL TRADES
        </Link>
      </section>

      <section className="section trade-detail">
        <div className="section-heading">
          <span className="section-label">ABOUT THE TRADE</span>
          <h2>{trade.name}</h2>
          <p>{trade.description}</p>
        </div>

        <div className="course-info-grid">
          <div className="course-info-card">
            <span>📅</span>
            <h3>Course Duration</h3>
            <p>{trade.duration}</p>
          </div>

          <div className="course-info-card">
            <span>🎓</span>
            <h3>Eligibility</h3>
            <p>{trade.eligibility}</p>
          </div>

          <div className="course-info-card">
            <span>🏫</span>
            <h3>Training</h3>
            <p>Practical and Technical Training</p>
          </div>
        </div>

        <div className="trade-content-block">
          <h2>Practical Training</h2>
          <p>
            Students receive practical training in workshop activities,
            tools, equipment and trade-related operations.
          </p>

          <div className="skill-grid">
            {trade.practicalTraining.map((item) => (
              <div className="skill-card" key={item}>
                <span>✓</span>
                {item}
              </div>
            ))}
          </div>
        </div>

        <div className="trade-content-block">
          <h2>Skills and Learning Areas</h2>
          <div className="skill-grid">
            {trade.skills.map((skill) => (
              <div className="skill-card" key={skill}>
                <span>✓</span>
                {skill}
              </div>
            ))}
          </div>
        </div>

        <div className="trade-content-block">
          <h2>Career Opportunities</h2>
          <div className="career-grid">
            {trade.careerOpportunities.map((career) => (
              <div className="career-card" key={career}>
                <span>➜</span>
                {career}
              </div>
            ))}
          </div>
        </div>

        <div className="trade-enquiry">
          <h2>Interested in {trade.name}?</h2>
          <p>
            Contact Acharya ITI, Tumkur for admission information
            and seat availability.
          </p>
          <Link to="/#admissions" className="primary-button">
            ADMISSION ENQUIRY
          </Link>
        </div>
      </section>
    </main>
  )
}

function HomePage() {
  return (
    <main>
      <section className="hero" id="home">
        <div className="hero-overlay">
          <div className="hero-content">
            <span className="eyebrow">WELCOME TO ACHARYA ITI</span>
            <h1>BUILD YOUR FUTURE<br />WITH SKILLS</h1>
            <p>
              Empowering students through technical education,
              practical training and skill development.
            </p>
            <a className="primary-button" href="#trades">
              EXPLORE OUR TRADES →
            </a>
          </div>
        </div>
      </section>

      <section className="intro section" id="about">
        <span className="section-label">ABOUT OUR INSTITUTE</span>
        <h2>Welcome to Acharya ITI, Tumkur</h2>
        <p>
          Acharya ITI is committed to providing technical education
          and practical skill development. Our aim is to help students
          develop industry-relevant knowledge, professional confidence
          and practical abilities.
        </p>
      </section>

      <section className="trades-section section" id="trades">
        <div className="section-heading">
          <span className="section-label">TECHNICAL EDUCATION</span>
          <h2>Explore Our Trades</h2>
          <p>Choose a trade and explore its learning opportunities.</p>
        </div>

        <div className="trade-grid">
          {trades.map((trade) => (
            <article className="trade-card" key={trade.slug}>
              <Link to={`/trades/${trade.slug}`}>
                <img src={trade.image} alt={trade.name} />
                <div className="trade-content">
                  <span className="trade-icon">{trade.icon}</span>
                  <h3>{trade.name}</h3>
                  <p>{trade.description}</p>
                  <span className="trade-link">VIEW TRADE DETAILS →</span>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </section>

      
<section className="facilities-section section" id="facilities">
  <div className="section-heading">
    <span className="section-label">LEARNING ENVIRONMENT</span>
    <h2>Our Facilities</h2>
    <p>
      We provide a supportive learning environment with facilities
      that encourage practical training, knowledge and overall development.
    </p>
  </div>

  <div className="facility-grid">
    <div>🛠️ <h3>Workshops</h3></div>
    <div>🔬 <h3>Laboratories</h3></div>
    <div>💻 <h3>Computer Lab</h3></div>
    <div>📚 <h3>Library</h3></div>
    <div>🏫 <h3>Classrooms</h3></div>
    <div>🚰 <h3>Drinking Water</h3></div>
    <div>⚽ <h3>Sports Facilities</h3></div>
    <div>🎥 <h3>Audio-Visual Classes</h3></div>
    <div>🤝 <h3>Placement Cell</h3></div>
  </div>
</section>


      
      


<section className="gallery-section section" id="gallery">
  <div className="section-heading">
    <span className="section-label">CAMPUS LIFE</span>
    <h2>Life at Acharya ITI</h2>
    <p>
      Explore our technical training, sports and student activities.
    </p>
  </div>

  <div className="gallery-categories">

    <details className="gallery-category-card">
      <summary>
        <h3>Workshop &amp; Lab Training</h3>
        <p>Developing practical knowledge and technical skills.</p>
        <span>View Photos +</span>
      </summary>
      <div className="category-photo-grid">
        {["workshop1.jpeg", "workshop2.jpeg", "workshop3.jpeg", "workshop4.jpeg"].map(photo => (
          <img key={photo} src={`/images/workshops/${photo}`} alt="Workshop training" />
        ))}
      </div>
    </details>

    <details className="gallery-category-card">
      <summary>
        <h3>Sports Activities</h3>
        <p>Encouraging teamwork, fitness and sportsmanship.</p>
        <span>View Photos +</span>
      </summary>
      <div className="category-photo-grid">
        {["sports1.jpeg", "sports2.jpeg", "sports3.jpeg", "sports4.jpeg", "sports5.jpeg", "sports6.jpeg"].map(photo => (
          <img key={photo} src={`/images/sports/${photo}`} alt="Sports activities" />
        ))}
      </div>
    </details>

    <details className="gallery-category-card">
      <summary>
        <h3>Audio-Visual Classes</h3>
        <p>Supporting interactive and effective learning.</p>
        <span>View Photos +</span>
      </summary>
      <div className="category-photo-grid">
        {["AV1.jpeg", "AV2.jpeg", "AV3.jpeg", "AV4.jpeg", "AV5.jpeg"].map(photo => (
          <img key={photo} src={`/images/audio-visual/${photo}`} alt="Audio-Visual classes" />
        ))}
      </div>
    </details>

    <details className="gallery-category-card">
      <summary>
        <h3>Campus &amp; Infrastructure</h3>
        <p>A supportive environment for technical education.</p>
        <span>View Photos +</span>
      </summary>
      <div className="category-photo-grid">
        {[
          "/images/main-building.png",
          "/images/electronics-lab.png",
          "/images/fitter-workshop.png",
          "/images/turner-workshop.png"
        ].map(photo => (
          <img key={photo} src={photo} alt="Acharya ITI campus and facilities" />
        ))}
      </div>
    </details>

    <details className="gallery-category-card">
  <summary>
    <h3>Placement Activities</h3>
    <p>Preparing trainees for employment and career opportunities.</p>
    <span>View Photos +</span>
  </summary>
  <div className="category-photo-grid">
    {["place1.jpeg", "place2.jpeg", "place3.jpeg", "place4.jpeg"].map(photo => (
      <img
        key={photo}
        src={`/images/placement/${photo}`}
        alt="Placement activities at Acharya ITI"
      />
    ))}
  </div>
</details>

<details className="gallery-category-card">
  <summary>
    <h3>Convocation &amp; Events</h3>
    <p>Celebrating achievements and memorable institute events.</p>
    <span>View Photos +</span>
  </summary>
  <div className="category-photo-grid">
    {["con1.jpeg", "con2.jpeg", "con3.jpeg", "con5.jpeg"].map(photo => (
      <img
        key={photo}
        src={`/images/convocation/${photo}`}
        alt="Convocation and events at Acharya ITI"
      />
    ))}
  </div>
</details>

    
  </div>
</section>



<section className="admission-section" id="admissions">
  <h2>Admissions Open</h2>
  <p>
    Start your technical career with Acharya Industrial Training Institute,
    Tumkur. Direct admissions are available for Electronics Mechanic,
    Fitter and Turner (two-year courses).
  </p>

  <div className="admission-details">
    <h3>Eligibility</h3>
    <p>Students who have passed SSLC (10th Standard).</p>

    <h3>Admission Period</h3>
    <p>
      Admissions begin after SSLC results are announced and continue
      until the available seats are filled.
    </p>

    <h3>Documents Required</h3>
    <ol>
      <li>SSLC marks card</li>
      <li>Aadhaar card</li>
      <li>Minimum 5-year study certificate (compulsory for all students)</li>
      <li>Caste and income certificate (if applicable)</li>
      <li>Bank passbook photocopy</li>
      <li>Six recent passport-size colour photographs</li>
    </ol>
  </div>

  <a href="#contact" className="primary-button">
    ADMISSION ENQUIRY →
  </a>
</section>

<section className="contact-section section" id="contact">
  <div className="section-heading">
    <span className="section-label">GET IN TOUCH</span>
    <h2>Contact Us</h2>
    <p>
      For admissions and course enquiries, please contact
      Acharya Industrial Training Institute, Tumkur.
    </p>
  </div>

  <div className="contact-grid">
    <div className="contact-card">
      <h3>📍 Institute Address</h3>
      <p>
        Acharya Industrial Training Institute<br />
        Near Panchayath Office,<br />
        Devaryanadurga Road,<br />
        Tumkur – 572104, Karnataka.
      </p>
    </div>

    <div className="contact-card">
      <h3>📞 Phone</h3>
      <p>
        <a href="tel:9886681666">9886681666</a>
      </p>
    </div>

    <div className="contact-card">
      <h3>✉️ Email</h3>
      <p>
        <a href="mailto:aititumkur@gmail.com">
          aititumkur@gmail.com
        </a>
      </p>
    </div>
  </div>
</section>

    </main>
  )
}


function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-content">
        <h2>Acharya Industrial Training Institute</h2>
        <p className="footer-location">Tumkur, Karnataka</p>

        <p>
          Near Panchayath Office, Devaryanadurga Road,
          <br />
          Tumkur – 572104, Karnataka.
        </p>

        <div className="footer-contact">
          <a href="tel:9886681666">Phone: 9886681666</a>
          <a href="mailto:aititumkur@gmail.com">
            Email: aititumkur@gmail.com
          </a>
        </div>

        <p className="footer-management">
          Managed by Kamal Krishna Educational Society
        </p>
      </div>

      <div className="footer-bottom">
        © {new Date().getFullYear()} Acharya Industrial Training Institute,
        Tumkur. All Rights Reserved.
      </div>
    </footer>
  )
}


function App() {
  const [showBackToTop, setShowBackToTop] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 300)
    }

    window.addEventListener('scroll', handleScroll)
    handleScroll()

    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/trades/:tradeSlug" element={<TradePage />} />
        <Route path="*" element={<main className="section"><h2>Page not found</h2><Link to="/">Return Home</Link></main>} />
      </Routes>
      <Footer />

      {showBackToTop && (
        <button
          className="back-to-top"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Back to top"
        >
          ↑
        </button>
      )}
    </BrowserRouter>
  )
}

export default App

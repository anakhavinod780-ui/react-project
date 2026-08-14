import React, { useState } from "react";
import "./About.css";

function About() {
  const [showGoals, setShowGoals] = useState(false);
  const [showValues, setShowValues] = useState(false);

  return (
  <div className="about-page">

      {/* Hero Section */}
      <section className="about-hero">
        <h1>Mar Alias College</h1>
        <p>
          Excellence in Education • Innovation • Leadership • Character
        </p>
      </section>

      {/* About */}
      <section className="about-content">
        <h2>About the College</h2>

        <p>
          Mar Elias College is a premier institution committed to academic
          excellence, innovation, and holistic student development. The college
          provides quality education supported by experienced faculty, modern
          infrastructure, smart classrooms, laboratories, library facilities,
          and industry-oriented learning.
        </p>

        <p>
          Students are encouraged to participate in research, cultural
          activities, sports, leadership programmes, and community service to
          become responsible professionals and good citizens.
        </p>
      </section>

      {/* Vision */}
      <section className="about-box">
        <h2>Our Vision</h2>

        <p>
          To become a centre of excellence in higher education by empowering
          students with knowledge, values, innovation, and leadership.
        </p>
      </section>

      {/* Mission */}
      <section className="about-box">
        <h2>Our Mission</h2>

        <ul>
          <li>Provide quality education.</li>
          <li>Promote innovation and research.</li>
          <li>Develop leadership qualities.</li>
          <li>Encourage ethical values.</li>
          <li>Prepare students for successful careers.</li>
        </ul>
      </section>

      {/* Goals */}

    <div className="accordion">
    <button
        className="accordion-btn"
        onClick={() => setShowGoals(!showGoals)}
    >
        {showGoals ? "−" : "+"}
    </button>

    <h2>Our Goals</h2>
</div>

{showGoals && (
    <div className="accordion-content">
        <ul>
            <li>Deliver quality education.</li>
            <li>Promote innovation and entrepreneurship.</li>
            <li>Develop leadership skills.</li>
            <li>Strengthen industry partnerships.</li>
            <li>Encourage social responsibility.</li>
        </ul>
    </div>
)}

    {/* Core Values Accordion */}
      <div className="accordion">
        <button
          className="accordion-btn"
          onClick={() => setShowValues(!showValues)}
         
        >
          {showValues ? "−" : "+"}
        </button>
       
          <h2>Core Values</h2>
      {showValues && (
        <div className="accordion-content">
          <ul>
            <li>Integrity</li>
            <li>Excellence</li>
            <li>Innovation</li>
            <li>Respect</li>
            <li>Leadership</li>
            <li>Service</li>
          </ul>
        </div>

      )}  
     

      {/* Statistics */}

      <section className="stats">

        <div className="stat-card">
          <h1>3000+</h1>
          <p>Students</p>
        </div>

        <div className="stat-card">
          <h1>25+</h1>
          <p>Academic Programmes</p>
        </div>

        <div className="stat-card">
          <h1>20+</h1>
          <p>Departments</p>
        </div>

        <div className="stat-card">
          <h1>100+</h1>
          <p>Faculty Members</p>
        </div>

      </section>
 </div>
    </div>
  );
}

export default About;
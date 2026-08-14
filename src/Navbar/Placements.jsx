import React from 'react';
import './Placements.css';
import { useNavigate } from "react-router-dom";


function Placements() {
  const navigate = useNavigate();
  const stats = [
    { value: '95%', label: 'Students Placed' },
    { value: '300+', label: 'Recruiting Companies' },
    { value: '10k+', label: 'Internship Opportunities' },
    { value: '4.5/5', label: 'Student Satisfaction' }
  ];

  const trainingAreas = [
    'Aptitude and Logical Reasoning',
    'Communication and Soft Skills',
    'Resume and Interview Preparation',
    'Technical Skill Enhancement',
    'Mock Interviews and HR Guidance'
  ];

  const recruiters = ['TCS', 'Infosys', 'Wipro', 'Accenture', 'Microsoft', 'Google'];

  return (
    <div className="placements-page">
      <section className="hero-section">
        <h1>Placement Opportunities for a Bright Future</h1>
        <p>
          Our college placement cell helps students build strong careers through
          industry training, internships, and direct recruitment opportunities.
        </p>
        <button onClick={() => navigate("/placement-apply")}>
  Apply for Placement Support
</button>
      </section>

      <section className="stats-section">
        {stats.map((item, index) => (
          <div key={index} className="stat-card">
            <h3>{item.value}</h3>
            <p>{item.label}</p>
          </div>
        ))}
      </section>

      <section className="content-section">
        <div className="card">
          <h2>Training & Career Development</h2>
          <p>
            We provide complete support to students from skill development to interview readiness.
          </p>
          <ul>
            {trainingAreas.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="card">
          <h2>Placement Process</h2>
          <p>
            Our placement team guides students at every stage of the hiring journey.
          </p>
          <div className="steps">
            <div className="step">1. Skill Training</div>
            <div className="step">2. Internship Support</div>
            <div className="step">3. Campus Drives</div>
            <div className="step">4. Job Placement</div>
          </div>
        </div>
      </section>

      <section className="recruiter-section">
        <h2>Top Recruiters</h2>
        <div className="recruiter-grid">
          {recruiters.map((company, index) => (
            <div key={index} className="recruiter-box">{company}</div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Placements;
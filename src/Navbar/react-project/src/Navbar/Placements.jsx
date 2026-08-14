import React from 'react';

function Placements() {
  const stats = [
    { value: '95%', label: 'Students Placed' },
    { value: '300+', label: 'Recruiting Companies' },
    { value: '10k+', label: 'Internship Opportunities' },
    { value: '4.5/5', label: 'Student Satisfaction' }
  ];

  const trainingAreas = [
    'Aptitude and Logical Reasoning',
    'Communication and Soft Skills',
    'Resume and Portfolio Building',
    'Technical Interview Preparation',
    'Mock Interviews and HR Sessions'
  ];

  const recruiters = ['TCS', 'Infosys', 'Wipro', 'Accenture', 'Microsoft', 'Google'];

  return (
    <div style={styles.page}>
      <section style={styles.hero}>
        <div>
          <p style={styles.eyebrow}>Career Development Center</p>
          <h1 style={styles.title}>Placement Opportunities That Shape Your Future</h1>
          <p style={styles.subtitle}>
            We prepare students for successful careers through industry-focused training,
            internships, and strong corporate partnerships.
          </p>
          <button type="button" style={styles.button}>
            Contact Placement Cell
          </button>
        </div>
      </section>

      <section style={styles.statsSection}>
        {stats.map((item, index) => (
          <div key={index} style={styles.statCard}>
            <h3 style={styles.statValue}>{item.value}</h3>
            <p style={styles.statLabel}>{item.label}</p>
          </div>
        ))}
      </section>

      <section style={styles.contentSection}>
        <div style={styles.card}>
          <h2 style={styles.heading}>Training and Career Development</h2>
          <p style={styles.text}>
            Our placement team provides complete support from skill development to
            interview readiness so students can confidently step into the professional world.
          </p>
          <ul style={styles.list}>
            {trainingAreas.map((item, index) => (
              <li key={index} style={styles.listItem}>
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div style={styles.card}>
          <h2 style={styles.heading}>Placement Process</h2>
          <p style={styles.text}>
            We guide students through every step of the placement journey, including
            resume building, aptitude training, mock interviews, and recruiter interaction.
          </p>
          <div style={styles.steps}>
            <div style={styles.step}>1. Skill Training</div>
            <div style={styles.step}>2. Internship Support</div>
            <div style={styles.step}>3. Campus Drive</div>
            <div style={styles.step}>4. Job Placement</div>
          </div>
        </div>
      </section>

      <section style={styles.recruiterSection}>
        <h2 style={styles.heading}>Top Recruiters</h2>
        <div style={styles.recruiterGrid}>
          {recruiters.map((company, index) => (
            <div key={index} style={styles.recruiterBox}>
              {company}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

const styles = {
  page: {
    fontFamily: 'Arial, sans-serif',
    color: '#1f2937',
    backgroundColor: '#f8fafc',
    lineHeight: 1.6
  },
  hero: {
    background: 'linear-gradient(135deg, #0f4c81, #2563eb)',
    color: 'white',
    padding: '80px 24px',
    textAlign: 'center'
  },
  eyebrow: {
    textTransform: 'uppercase',
    letterSpacing: '2px',
    fontSize: '14px',
    marginBottom: '10px',
    color: '#dbeafe'
  },
  title: {
    fontSize: '36px',
    margin: '0 0 12px'
  },
  subtitle: {
    fontSize: '18px',
    maxWidth: '700px',
    margin: '0 auto'
  },
  button: {
    display: 'inline-block',
    marginTop: '20px',
    padding: '12px 20px',
    backgroundColor: '#fff',
    color: '#0f4c81',
    textDecoration: 'none',
    borderRadius: '8px',
    fontWeight: 'bold',
    cursor: 'pointer',
    border: 'none'
  },
  statsSection: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
    gap: '16px',
    padding: '30px 24px',
    maxWidth: '1100px',
    margin: '0 auto'
  },
  statCard: {
    backgroundColor: 'white',
    borderRadius: '12px',
    padding: '20px',
    textAlign: 'center',
    boxShadow: '0 2px 8px rgba(0,0,0,0.08)'
  },
  statValue: {
    fontSize: '28px',
    margin: '0 0 6px',
    color: '#2563eb'
  },
  statLabel: {
    margin: 0,
    color: '#6b7280'
  },
  contentSection: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: '20px',
    padding: '0 24px 30px',
    maxWidth: '1100px',
    margin: '0 auto'
  },
  card: {
    backgroundColor: 'white',
    borderRadius: '12px',
    padding: '24px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.08)'
  },
  heading: {
    fontSize: '24px',
    marginTop: 0,
    color: '#0f4c81'
  },
  text: {
    marginBottom: '12px'
  },
  list: {
    paddingLeft: '20px'
  },
  listItem: {
    marginBottom: '8px'
  },
  steps: {
    display: 'grid',
    gap: '10px',
    marginTop: '12px'
  },
  step: {
    backgroundColor: '#eff6ff',
    padding: '10px',
    borderRadius: '8px',
    fontWeight: 'bold',
    color: '#1d4ed8'
  },
  recruiterSection: {
    padding: '0 24px 40px',
    maxWidth: '1100px',
    margin: '0 auto'
  },
  recruiterGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
    gap: '12px'
  },
  recruiterBox: {
    backgroundColor: 'white',
    padding: '16px',
    textAlign: 'center',
    borderRadius: '8px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
    fontWeight: 'bold',
    color: '#374151'
  }
};

export default Placements;
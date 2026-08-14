import "../History.css";

function History() {
  return (
    <div className="history-page">

      <div className="history-header">
        <h1>B.A. History</h1>
        <p>
          Explore the rich heritage of civilizations, cultures, and historical
          events while developing research, analytical, and critical thinking skills.
        </p>
      </div>

      <div className="history-container">

        <section className="history-card">
          <h2>About the Programme</h2>
          <p>
            The Bachelor of Arts in History is a three-year undergraduate
            programme that provides an in-depth understanding of world history,
            Indian history, archaeology, heritage studies, and historical
            research. The programme helps students develop analytical thinking
            and research skills while understanding the evolution of societies
            and cultures.
          </p>
        </section>

        <section className="history-card">
          <h2>Programme Highlights</h2>
          <ul>
            <li>Three-Year Undergraduate Degree</li>
            <li>Experienced Faculty Members</li>
            <li>Educational Tours & Heritage Visits</li>
            <li>Research-Based Learning</li>
            <li>Seminars & Workshops</li>
            <li>Career Guidance</li>
          </ul>
        </section>

        <section className="history-card">
          <h2>Course Details</h2>

          <div className="details">

            <div className="detail-box">
              <h3>Duration</h3>
              <p>3 Years (6 Semesters)</p>
            </div>

            <div className="detail-box">
              <h3>Eligibility</h3>
              <p>Plus Two or Equivalent</p>
            </div>

            <div className="detail-box">
              <h3>Mode</h3>
              <p>Full Time</p>
            </div>

            <div className="detail-box">
              <h3>Medium</h3>
              <p>English</p>
            </div>

          </div>
        </section>

        <section className="history-card">
          <h2>Major Subjects</h2>
          <ul>
            <li>Ancient Indian History</li>
            <li>Medieval Indian History</li>
            <li>Modern Indian History</li>
            <li>World History</li>
            <li>Kerala History</li>
            <li>Archaeology</li>
            <li>Historiography</li>
            <li>Political History</li>
            <li>Cultural Heritage</li>
            <li>Research Methodology</li>
          </ul>
        </section>

        <section className="history-card">
          <h2>Career Opportunities</h2>
          <ul>
            <li>Historian</li>
            <li>Archaeologist</li>
            <li>Museum Curator</li>
            <li>Teacher</li>
            <li>Research Assistant</li>
            <li>Civil Services</li>
            <li>Archivist</li>
            <li>Heritage Consultant</li>
            <li>Tourism Officer</li>
            <li>Higher Studies (M.A., NET, Ph.D.)</li>
          </ul>
        </section>

      </div>

    </div>
  );
}

export default History;
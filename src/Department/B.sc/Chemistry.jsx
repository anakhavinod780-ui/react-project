import "../Chemistry.css";

function Chemistry() {
  return (
    <div className="chem-page">

      <div className="chem-header">
        <h1>B.Sc. Chemistry</h1>

        <p>
          Learn the science of substances, chemical reactions, laboratory
          techniques, and industrial applications.
        </p>

      </div>

      <div className="chem-container">

        <section className="chem-card">

          <h2>About the Programme</h2>

          <p>
            The B.Sc. Chemistry programme provides knowledge of organic,
            inorganic, physical, and analytical chemistry with extensive
            laboratory practice.
          </p>

        </section>

        <section className="chem-card">

          <h2>Major Subjects</h2>

          <ul>
            <li>Organic Chemistry</li>
            <li>Inorganic Chemistry</li>
            <li>Physical Chemistry</li>
            <li>Analytical Chemistry</li>
            <li>Biochemistry</li>
            <li>Industrial Chemistry</li>
          </ul>

        </section>

        <section className="chem-card">

          <h2>Career Opportunities</h2>

          <ul>
            <li>Chemist</li>
            <li>Quality Analyst</li>
            <li>Research Scientist</li>
            <li>Laboratory Technician</li>
            <li>Pharmaceutical Industry</li>
            <li>Higher Studies</li>
          </ul>

        </section>

      </div>

    </div>
  );
}

export default Chemistry;
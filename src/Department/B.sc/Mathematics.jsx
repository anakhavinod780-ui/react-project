import "../Mathematics.css";

function Mathematics() {
  return (
    <div className="math-page">

      <div className="math-header">
        <h1>B.Sc. Mathematics</h1>
        <p>
          Build strong analytical and logical reasoning skills through pure and applied mathematics.
        </p>
      </div>

      <div className="math-container">

        <section className="math-card">
          <h2>About the Programme</h2>
          <p>
            The B.Sc. Mathematics programme focuses on algebra, calculus,
            statistics, geometry, numerical methods, and mathematical modelling.
          </p>
        </section>

        <section className="math-card">
          <h2>Programme Highlights</h2>

          <ul>
            <li>Experienced Faculty</li>
            <li>Mathematical Research</li>
            <li>Problem Solving Skills</li>
            <li>Seminars & Workshops</li>
            <li>Project Work</li>
            <li>Placement Support</li>
          </ul>

        </section>

        <section className="math-card">
          <h2>Career Opportunities</h2>

          <ul>
            <li>Statistician</li>
            <li>Data Scientist</li>
            <li>Teacher</li>
            <li>Bank Officer</li>
            <li>Research Assistant</li>
            <li>Actuary</li>
          </ul>

        </section>

      </div>

    </div>
  );
}

export default Mathematics;
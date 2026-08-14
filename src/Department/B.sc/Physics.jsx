import "../Physics.css";

function Physics() {
  return (
    <div className="physics-page">

      <div className="physics-header">
        <h1>B.Sc. Physics</h1>

        <p>
          Explore the principles governing matter, energy, space, and technology.
        </p>

      </div>

      <div className="physics-container">

        <section className="physics-card">
          <h2>About the Programme</h2>

          <p>
            The B.Sc. Physics programme develops scientific knowledge through
            laboratory experiments, research, and theoretical concepts.
          </p>

        </section>

        <section className="physics-card">

          <h2>Major Subjects</h2>

          <ul>
            <li>Mechanics</li>
            <li>Electronics</li>
            <li>Quantum Physics</li>
            <li>Optics</li>
            <li>Thermodynamics</li>
            <li>Nuclear Physics</li>
          </ul>

        </section>

        <section className="physics-card">

          <h2>Career Opportunities</h2>

          <ul>
            <li>Scientist</li>
            <li>Research Assistant</li>
            <li>Teacher</li>
            <li>Laboratory Officer</li>
            <li>Space Research</li>
            <li>Higher Studies</li>
          </ul>

        </section>

      </div>

    </div>
  );
}

export default Physics;
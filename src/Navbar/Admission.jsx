import "./Admissions.css";

function Admission() {
  return (
    <div className="admission-page">

      {/* Header */}
      <div className="admission-header">
        <h1>Admissions</h1>
        <p>
          Mar Elias College welcomes aspiring students who are passionate about
          learning and personal growth. Our admission process is designed to
          ensure equal opportunities for all eligible candidates. We are
          committed to providing quality education in a supportive and
          inclusive environment.
        </p>
      </div>

      <div className="admission-container">

        {/* Eligibility */}
        <div className="admission-card">
          <h2>Eligibility</h2>
          <p>
            Candidates seeking admission must have successfully completed the
            qualifying examination recognized by the appropriate educational
            board or university. Eligibility requirements may vary depending on
            the selected programme.
          </p>
        </div>

        {/* Admission Process */}
        <div className="admission-card">
          <h2>Admission Process</h2>

          <ul>
            <li>Submit the online or offline application form.</li>
            <li>Attach all required academic documents.</li>
            <li>Attend counselling or an interview (if applicable).</li>
            <li>Selection is based on merit and college admission guidelines.</li>
          </ul>
        </div>

        {/* Documents */}
        <div className="admission-card">
          <h2>Documents Required</h2>

          <ul>
            <li>10th Mark Sheet</li>
            <li>12th Mark Sheet</li>
            <li>Transfer Certificate (TC)</li>
            <li>Conduct Certificate</li>
            <li>Passport-size Photographs</li>
            <li>Aadhaar Card / Passport</li>
            <li>Community/Caste Certificate (if applicable)</li>
          </ul>
        </div>

        {/* Why Choose */}
        <div className="admission-card">
          <h2>Why Choose Mar Elias College?</h2>

          <ul>
            <li>Experienced and dedicated faculty.</li>
            <li>Modern classrooms and laboratories.</li>
            <li>Well-equipped library and digital learning resources.</li>
            <li>Career guidance and placement support.</li>
            <li>Sports, arts, and extracurricular activities.</li>
            <li>Safe, inclusive, and student-friendly campus.</li>
          </ul>
        </div>

        {/* Contact */}
        <div className="admission-card">
          <h2>Contact the Admission Office</h2>

          <div className="details">

            <div className="detail-box">
              <h3>Office Hours</h3>
              <p>Monday - Friday</p>
              <p>9:00 AM - 4:30 PM</p>
            </div>

            <div className="detail-box">
              <h3>Admission Support</h3>
              <p>
                For admission-related enquiries, students and parents are
                welcome to contact the Admission Office. Our team will assist
                with application procedures, eligibility, and course selection.
              </p>
            </div>

          </div>
        </div>

      </div>

    </div>
  );
}

export default Admission;
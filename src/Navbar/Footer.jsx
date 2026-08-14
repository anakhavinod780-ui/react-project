import "./Footer.css";

function Footer() {
  return (
    <footer className="all-footer">
      <div className="footer-container">
        <h2>Mar Alias College</h2>

        <p>
          Mar Alias College is dedicated to empowering students through
          quality education, innovation, and ethical values. We aim to create
          lifelong learners who contribute positively to society.
        </p>

        <div className="footer-details">
          <p><strong>📍 Address:</strong> Ernakulam, Kerala, India</p>
          <p><strong>📞 Phone:</strong> +91 7845687512</p>
          <p><strong>✉️ Email:</strong> info@maraliascollege.edu.in</p>
          <p><strong>🌐 Website:</strong> www.maraliascollege.edu.in</p>
        </div>

        <hr />

        <p className="copyright">
          © 2026 Mar Alias College. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
import "./Contact.css";

function Contact() {
  return (
    <>
      <section className="contact-hero">
        <h1>Contact Us</h1>
        <p>
          We'd love to hear from you. Contact us for admissions, courses,
          placements, or any other enquiries.
        </p>
      </section>

      <section className="contact-container">

        <div className="contact-info">

          <h2>Get in Touch</h2>

          <div className="info-box">
            <h3> Address</h3>
            <p>
              Mar Alias College<br />
             Kacheripady P O<br />
               Ernakulam<br />
              Kerala - 686121
            </p>
          </div>

          <div className="info-box">
            <h3> Phone</h3>
            <p>+91 7845687512</p>
            <p>+91 5412789632</p>
          </div>

          <div className="info-box">
            <h3> Email</h3>
            <p>marelias@mecollege.ac.in</p>
          </div>

          <div className="info-box">
            <h3> Office Hours</h3>
            <p>Monday - Friday : 9:00 AM - 4:30 PM</p>
            <p>Saturday : 9:00 AM - 1:00 PM</p>
            <p>Sunday : Closed</p>
          </div>

        </div>

        <div className="contact-form">

          <h2>Send Us a Message</h2>

          <form>

            <input
              type="text"
              placeholder="Full Name"
            />

            <input
              type="email"
              placeholder="Email Address"
            />

            <input
              type="text"
              placeholder="Phone Number"
            />

            <input
              type="text"
              placeholder="Subject"
            />

            <textarea
              rows="6"
              placeholder="Write your message..."
            ></textarea>

            <button type="submit">
              Send Message
            </button>

          </form>

        </div>

      </section>

      <section className="map-section">

        <h2>Our Location</h2>

        <iframe
          title="Mar Elias College"
          src="https://www.google.com/maps?q=Mar+Elias+College+Kottappady+Ernakulam&output=embed"
          width="100%"
          height="400"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
        ></iframe>

      </section>
    </>
  );
}

export default Contact;
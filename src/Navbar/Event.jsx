import "./Event.css";

function Event() {

  const events = [
  {
    title: "Freshers' Day 2026",
    date: "15 August 2026",
    category: "Campus Event",
    image: "https://images.openai.com/static-rsc-4/EFe3cG3UpxLSq8i9t51aO8RBSxn7OVrG2CrZlo0-ymvFpV3fn5qFlY4AXQjr0Kp75Surnx9hScwsllfMMIBjE4UcT4L9XBjvbm5FemC9fDnrt8iUQhKLUgnOxjfsGR-nErgRenP1a4Zxebetk7gW3E7cwE1Dse-Iw_ghZEb6aUj5lG2HOk13Kq-WYuetWsQK?purpose=fullsize",
    description:
      "A warm welcome for new students with cultural performances, games, and interactive sessions."
  },
  {
    title: "National Tech Fest",
    date: "05 September 2026",
    category: "Technology",
    image: "https://www.stvincentngp.edu.in/img/events/event_1665634761.jpg",
    description:
      "Coding competitions, project exhibitions, robotics, and technical workshops."
  },
  {
    title: "Career Guidance Seminar",
    date: "18 September 2026",
    category: "Career",
    image: "https://images.openai.com/static-rsc-4/SdXoThlcyL18uFH9PZT_T6nZofYlb8EClR12649aQDEfSjeB3vavdt8grZQ4alm_W9zJ9DQBr9du5HZAcNKyJf89HH-v9uB5ByrdNrADOpRVzH2CuJoQfcUz9RhtwKMYmw1oUdvXBxDAUqufEDEPfxMx_cPd4m6zTppmeXPLNQJZZiNy-thBsKQPIs4h7s8n?purpose=fullsize",
    description:
      "Industry experts share career opportunities, resume building, and interview preparation."
  },
  {
    title: "Sports Meet",
    date: "10 October 2026",
    category: "Sports",
    image: "https://jagrancollege.ac.in/wp-content/uploads/2023/05/189.jpg",
    description:
      "Annual sports competitions including athletics, football, volleyball, badminton, and indoor games."
  },
  {
    title: "Arts & Cultural Fest",
    date: "22 October 2026",
    category: "Cultural",
    image: "https://images.openai.com/static-rsc-4/pRDPwBtXZohIOfQccMSRppAYkSKi3QuSZ_jMFw-mqkf1qdtHYNBnTn9BoWPFWUOZ74ABP-w8J5Gxbx0QfgUpWhFO__Q9lkk7NuK7kNq9Pzfq3NH3ADbA1u3pmt1b43xLK2d4tUbFPBde3WNKrdgIfhYJK-r2wDJow30soLrCUWvmIsSZm6w5kEwuOMLvy4_c?purpose=fullsize",
    description:
      "Music, dance, drama, painting, photography, and literary competitions."
  },
  {
    title: "Placement Drive",
    date: "05 November 2026",
    category: "Placement",
    image: "https://images.openai.com/static-rsc-4/G0apGF0eSkZ5N9c5TONZ8bcetYYkcv8WqmJ3VwhLZf-69Sj5qVJGYEMvsK53ZE3FVaJzQe_iW4e2Jyfy8CpWlhSKcYX-eKOzREfjQNUfJFrBEnhcejgOnPYHt_U-u2JLM_SbyH_FfI8Z29CUfRWANRsIe5Jp0gc5n9WhR7M7gES0lt-aY0GmuocZ29MWOm1I?purpose=fullsize",
    description:
      "Campus recruitment drive with leading multinational companies and career opportunities."
  }
];

  return (
    <div className="events-page">

      <section className="events-hero">
        <h1>College Events</h1>

        <p>
          Discover exciting academic, cultural, sports, and placement events
          that help students learn, grow, and showcase their talents.
        </p>
      </section>

      <section className="events-container">

        {events.map((event, index) => (
          <div className="event-card" key={index}>

           <img
             src={event.image}
             alt={event.title}
             className="event-image"
            />

            <span className="event-category">
              {event.category}
            </span>

            <h2>{event.title}</h2>

            <p className="event-date">
               {event.date}
            </p>

            <p>{event.description}</p>

            <button>View Details</button>

          </div>
        ))}

      </section>

    </div>
  );
}

export default Event;
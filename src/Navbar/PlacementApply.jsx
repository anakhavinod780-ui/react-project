import React, { useState } from "react";
import "./PlacementApply.css";

function PlacementApply() {

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    regno: "",
    course: "",
    department: "",
    semester: "",
    cgpa: "",
    role: "",
    company: "",
    skills: ""
  });

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  }

  function submit(e) {
    e.preventDefault();

    alert("Placement Application Submitted Successfully!");

    // Clear all fields
    setForm({
      name: "",
      email: "",
      phone: "",
      regno: "",
      course: "",
      department: "",
      semester: "",
      cgpa: "",
      role: "",
      company: "",
      skills: ""
    });

    // Clear file input and checkbox
    e.target.reset();
  }

  return (
    <div className="apply-page">

      <h1>Placement Registration</h1>

      <p>
        Fill in your details to register for placement assistance.
      </p>

      <form onSubmit={submit}>

        <div className="form-grid">

          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={form.name}
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={form.email}
            onChange={handleChange}
            required
          />

          <input
            type="tel"
            name="phone"
            placeholder="Phone Number"
            value={form.phone}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="regno"
            placeholder="Register Number"
            value={form.regno}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="course"
            placeholder="Course"
            value={form.course}
            onChange={handleChange}
          />

          <input
            type="text"
            name="department"
            placeholder="Department"
            value={form.department}
            onChange={handleChange}
          />

          <input
            type="text"
            name="semester"
            placeholder="Semester"
            value={form.semester}
            onChange={handleChange}
          />

          <input
            type="text"
            name="cgpa"
            placeholder="CGPA"
            value={form.cgpa}
            onChange={handleChange}
          />

          <input
            type="text"
            name="role"
            placeholder="Preferred Job Role"
            value={form.role}
            onChange={handleChange}
          />

          <input
            type="text"
            name="company"
            placeholder="Preferred Company"
            value={form.company}
            onChange={handleChange}
          />

          <textarea
            name="skills"
            placeholder="Technical Skills"
            rows="5"
            value={form.skills}
            onChange={handleChange}
          ></textarea>

          <input type="file" />

        </div>

        <label className="checkbox">

          <input type="checkbox" required />

          I confirm that the information provided is correct.

        </label>

        <button type="submit">
          Submit Application
        </button>

      </form>

    </div>
  );
}

export default PlacementApply;
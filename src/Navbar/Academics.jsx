import { useState } from "react";
import "./Academics.css";

const departmentData = {
  Arts: [
    "B.A. English Language & Literature",
    "B.A. Journalism & Mass Communication",
    "B.A. Economics",
    "B.A. History",
    "B.A. Psychology",
  ],
  Commerce: [
    "B.Com",
    "B.Com Finance",
    "B.Com Computer Applications",
  ],
  Science: [
    "B.Sc Mathematics",
    "B.Sc Computer Science",
    "B.Sc Physics",
    "B.Sc Chemistry",
  ],
  Management: [
    "B.B.A",
    "B.C.A",
  ],
};

function Academics() {
  const [department, setDepartment] = useState("");
  const [programme, setProgramme] = useState("");

  const programmeOptions = department ? departmentData[department] : [];

  return (
    <div className="course-page">
      <div className="course-hero">
        <h1>Our Academic Programmes</h1>
        <p>
          Select a department and then choose a programme from the sub-dropdown.
        </p>
      </div>

      <div className="course-dropdown">
        <div className="dropdown-group">
          <label htmlFor="department-select">Department</label>
          <select
            id="department-select"
            value={department}
            onChange={(e) => {
              setDepartment(e.target.value);
              setProgramme("");
            }}
          >
            <option value="">Select department</option>
            {Object.keys(departmentData).map((dept) => (
              <option key={dept} value={dept}>
                {dept}
              </option>
            ))}
          </select>
        </div>

        <div className="dropdown-group">
          <label htmlFor="programme-select">Programme</label>
          <select
            id="programme-select"
            value={programme}
            onChange={(e) => setProgramme(e.target.value)}
            disabled={!department}
          >
            <option value="">
              {department ? "Select programme" : "Choose department first"}
            </option>
            {programmeOptions.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>
      </div>

      {programme && (
        <div className="programme-details">
          <h2>{programme}</h2>
          <p>
            Selected from the <strong>{department}</strong> department.
          </p>
          <div className="course-info">
            <p>
              <strong>Duration:</strong> 3 Years
            </p>
            <p>
              <strong>Eligibility:</strong> Plus Two
            </p>
            <p>
              <strong>Mode:</strong> Full Time
            </p>
          </div>
          <button className="apply-btn">Apply Now</button>
        </div>
      )}
    </div>
  );
}

export default Academics;
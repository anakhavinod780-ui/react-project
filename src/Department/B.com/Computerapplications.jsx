import "../Computerapplications.css";

function Computerapplication() {
  return (
    <div className="computer-page">
      

      <div className="computer-container">

        <div className="computer-card">
            <h1>B.Com Computer Applications</h1>
            
          <h2>Course Overview</h2>
          <p>
            B.Com Computer Applications combines commerce with computer
            technology, preparing students for careers in business,
            accounting, software applications, and digital enterprises.
          </p>
        </div>
        
        <div className="computer-card">
          <h2>Key Subjects</h2>
          <ul>
            <li>Financial Accounting</li>
            <li>Business Management</li>
            <li>Computer Fundamentals</li>
            <li>Programming Concepts</li>
            <li>Database Management</li>
            <li>Web Technologies</li>
            <li>E-Commerce</li>
            <li>Office Automation</li>
          </ul>
        </div>

        <div className="computer-card">
          <h2>Career Opportunities</h2>
          <ul>
            <li>Business Analyst</li>
            <li>Software Support Executive</li>
            <li>ERP Executive</li>
            <li>Database Administrator</li>
            <li>Office Administrator</li>
            <li>System Executive</li>
          </ul>
        </div>

      </div>
    </div>
  );
}

export default Computerapplication;
import "../Finance.css";

function Finance() {
  return (
    <div className="finance-page">
      

      <div className="finance-container">

        <div className="finance-card">
            <h1>B.Com Finance</h1>
            
          <h2>Course Overview</h2>
          <p>
            B.Com Finance is a three-year undergraduate programme designed to
            provide students with a strong foundation in accounting, banking,
            investment management, taxation, financial planning, and business
            management.
          </p>
        </div>

        <div className="finance-card">
          <h2>Key Subjects</h2>
          <ul>
            <li>Financial Accounting</li>
            <li>Corporate Accounting</li>
            <li>Business Economics</li>
            <li>Cost Accounting</li>
            <li>Financial Management</li>
            <li>Income Tax</li>
            <li>Auditing</li>
            <li>Investment Management</li>
          </ul>
        </div>

        <div className="finance-card">
          <h2>Career Opportunities</h2>
          <ul>
            <li>Financial Analyst</li>
            <li>Bank Officer</li>
            <li>Investment Advisor</li>
            <li>Accountant</li>
            <li>Tax Consultant</li>
            <li>Auditor</li>
          </ul>
        </div>

      </div>
    </div>
  );
}

export default Finance;
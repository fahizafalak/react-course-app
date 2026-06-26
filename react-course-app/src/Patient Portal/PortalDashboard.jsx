import "./PortalDashboard.css";

export default function PortalDashboard() {
  return (
    <div className="portal-dashboard">

      <div className="welcome-card">
        <h1>Welcome Back 👋</h1>
        <p>Manage your appointments, prescriptions and payments.</p>
      </div>

      <div className="portal-cards">

        <div className="portal-card">
          <h3>Appointments</h3>
          <h2>4</h2>
          <p>Upcoming Visits</p>
        </div>

        <div className="portal-card">
          <h3>Prescriptions</h3>
          <h2>7</h2>
          <p>Available Records</p>
        </div>

        <div className="portal-card">
          <h3>Pending Bills</h3>
          <h2>$450</h2>
          <p>Outstanding Amount</p>
        </div>

        <div className="portal-card">
          <h3>Health Score</h3>
          <h2>92%</h2>
          <p>Excellent</p>
        </div>

      </div>

      <div className="recent-section">
        <h2>Recent Activity</h2>

        <table>
          <thead>
            <tr>
              <th>Date</th>
              <th>Doctor</th>
              <th>Department</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <td>25 Jun 2026</td>
              <td>Dr. Amelia Chen</td>
              <td>Cardiology</td>
              <td>Completed</td>
            </tr>

            <tr>
              <td>28 Jun 2026</td>
              <td>Dr. Marcus Patel</td>
              <td>Neurology</td>
              <td>Scheduled</td>
            </tr>

            <tr>
              <td>02 Jul 2026</td>
              <td>Dr. Sofia Romero</td>
              <td>Pediatrics</td>
              <td>Scheduled</td>
            </tr>
          </tbody>
        </table>
      </div>

    </div>
  );
}
export default function Portal() {
  return (
    <div
      style={{
        padding: "30px",
        minHeight: "100vh",
        background: "#f8fafc",
      }}
    >
      <h1
        style={{
          fontSize: "36px",
          marginBottom: "10px",
          color: "#1e293b",
        }}
      >
        Patient Portal
      </h1>

      <p
        style={{
          color: "#64748b",
          marginBottom: "30px",
        }}
      >
        Welcome to the patient portal dashboard.
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "20px",
        }}
      >
        <div className="card">
          <h3>Appointments</h3>
          <h1>2</h1>
        </div>

        <div className="card">
          <h3>Prescriptions</h3>
          <h1>3</h1>
        </div>

        <div className="card">
          <h3>Payments</h3>
          <h1>$250</h1>
        </div>

        <div className="card">
          <h3>Medical Records</h3>
          <h1>12</h1>
        </div>
      </div>
    </div>
  );
}
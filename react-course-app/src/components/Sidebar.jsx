export default function Sidebar({ setPage }) {
  const menuItems = [
    { id: "dashboard", label: "📊 Dashboard" },
    { id: "patients", label: "👨‍⚕️ Patients" },
    { id: "doctors", label: "🩺 Doctors" },
    { id: "appointments", label: "📅 Appointments" },
    { id: "prescriptions", label: "💊 Prescriptions" },
    { id: "billing", label: "💳 Billing" },
    { id: "reports", label: "📈 Reports" },
  ];

  const contactSupport = () => {
    alert(
      "MediCore HMS Support\n\nEmail: support@medicore.com\nPhone: +91 9876543210\nAvailable: 24/7"
    );
  };

  return (
    <div
      style={{
        width: "270px",
        background: "#ffffff",
        borderRight: "1px solid #e5e7eb",
        padding: "25px",
        minHeight: "100vh",
        boxSizing: "border-box",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      <div>
        <h2
          style={{
            color: "#2563eb",
            marginBottom: "30px",
            fontWeight: "700",
          }}
        >
          🏥 MediCore HMS
        </h2>

        <p
          style={{
            color: "#94a3b8",
            fontSize: "13px",
            marginBottom: "15px",
            textTransform: "uppercase",
          }}
        >
          Workspace
        </p>

        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setPage(item.id)}
            style={{
              width: "100%",
              padding: "14px 16px",
              marginBottom: "10px",
              border: "none",
              borderRadius: "12px",
              background: "#f8fafc",
              color: "#1e293b",
              fontSize: "15px",
              fontWeight: "600",
              textAlign: "left",
              cursor: "pointer",
              transition: "0.3s",
            }}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div
        style={{
          padding: "15px",
          background: "#f8fafc",
          borderRadius: "12px",
        }}
      >
        <h4
          style={{
            marginBottom: "10px",
            color: "#1e293b",
          }}
        >
          Need Help?
        </h4>

        <p
          style={{
            color: "#64748b",
            fontSize: "14px",
            marginBottom: "15px",
          }}
        >
          Contact MediCore 24/7 support.
        </p>

        <button
          onClick={contactSupport}
          style={{
            width: "100%",
            padding: "10px",
            border: "none",
            borderRadius: "10px",
            background: "#2563eb",
            color: "white",
            cursor: "pointer",
            fontWeight: "600",
          }}
        >
          Contact Support
        </button>
      </div>
    </div>
  );
}
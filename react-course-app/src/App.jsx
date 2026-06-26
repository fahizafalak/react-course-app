import { useState } from "react";

import Sidebar from "./components/Sidebar";

import Dashboard from "./pages/Dashboard";
import Patients from "./pages/Patients";
import Doctors from "./pages/Doctors";
import Appointments from "./pages/Appointments";
import Prescriptions from "./pages/Prescriptions";
import Billing from "./pages/Billing";
import Reports from "./pages/Reports";

import Portal from "./Patient Portal/Portal";

function App() {
  const [page, setPage] = useState("dashboard");

  const renderPage = () => {
    switch (page) {
      case "patients":
        return <Patients />;

      case "doctors":
        return <Doctors />;

      case "appointments":
        return <Appointments />;

      case "prescriptions":
        return <Prescriptions />;

      case "billing":
        return <Billing />;

      case "reports":
        return <Reports />;

      case "portal":
        return <Portal />;

      default:
        return <Dashboard />;
    }
  };

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <Sidebar setPage={setPage} />

      <div
        style={{
          flex: 1,
          background: "#f8fafc",
        }}
      >
        {renderPage()}
      </div>
    </div>
  );
}

export default App;
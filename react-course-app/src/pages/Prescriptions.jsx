import { useState, useEffect } from "react";
import "./Patients.css";

export default function Prescriptions() {
  const [prescriptions, setPrescriptions] = useState([]);

  const [form, setForm] = useState({
    patient: "",
    doctor: "",
    medicine: "",
    dosage: "",
    instructions: "",
  });

  useEffect(() => {
    const saved = localStorage.getItem("prescriptions");

    if (saved) {
      setPrescriptions(JSON.parse(saved));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(
      "prescriptions",
      JSON.stringify(prescriptions)
    );
  }, [prescriptions]);

  const addPrescription = () => {
    if (
      !form.patient ||
      !form.doctor ||
      !form.medicine
    ) {
      alert("Fill all required fields");
      return;
    }

    const newPrescription = {
      id: `RX-${Date.now().toString().slice(-4)}`,
      date: new Date().toLocaleDateString(),
      ...form,
    };

    setPrescriptions([
      ...prescriptions,
      newPrescription,
    ]);

    setForm({
      patient: "",
      doctor: "",
      medicine: "",
      dosage: "",
      instructions: "",
    });
  };

  const deletePrescription = (id) => {
    setPrescriptions(
      prescriptions.filter((p) => p.id !== id)
    );
  };

  return (
    <div className="dashboard">
      <h1>Prescriptions</h1>

      <div className="patient-stats">
        <div className="stat-box">
          <h4>Total Prescriptions</h4>
          <h2>{prescriptions.length}</h2>
        </div>

        <div className="stat-box">
          <h4>Today's Records</h4>
          <h2>{prescriptions.length}</h2>
        </div>
      </div>

      <div className="card">
        <h3>Create Prescription</h3>

        <div className="form-grid">
          <input
            placeholder="Patient Name"
            value={form.patient}
            onChange={(e) =>
              setForm({
                ...form,
                patient: e.target.value,
              })
            }
          />

          <input
            placeholder="Doctor Name"
            value={form.doctor}
            onChange={(e) =>
              setForm({
                ...form,
                doctor: e.target.value,
              })
            }
          />

          <input
            placeholder="Medicine"
            value={form.medicine}
            onChange={(e) =>
              setForm({
                ...form,
                medicine: e.target.value,
              })
            }
          />

          <input
            placeholder="Dosage"
            value={form.dosage}
            onChange={(e) =>
              setForm({
                ...form,
                dosage: e.target.value,
              })
            }
          />

          <input
            placeholder="Instructions"
            value={form.instructions}
            onChange={(e) =>
              setForm({
                ...form,
                instructions: e.target.value,
              })
            }
          />
        </div>

        <button
          className="add-btn"
          onClick={addPrescription}
        >
          Save Prescription
        </button>
      </div>

      <div className="card">
        <table className="patient-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Patient</th>
              <th>Doctor</th>
              <th>Medicine</th>
              <th>Dosage</th>
              <th>Date</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {prescriptions.map((prescription) => (
              <tr key={prescription.id}>
                <td>{prescription.id}</td>
                <td>{prescription.patient}</td>
                <td>{prescription.doctor}</td>
                <td>{prescription.medicine}</td>
                <td>{prescription.dosage}</td>
                <td>{prescription.date}</td>

                <td>
                  <button
                    className="delete-btn"
                    onClick={() =>
                      deletePrescription(
                        prescription.id
                      )
                    }
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
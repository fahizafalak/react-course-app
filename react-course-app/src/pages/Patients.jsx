import { useState, useEffect } from "react";
import "./Patients.css";

export default function Patients() {
  const [patients, setPatients] = useState([]);
  const [search, setSearch] = useState("");

  const [form, setForm] = useState({
    name: "",
    age: "",
    gender: "",
    disease: "",
    doctor: "",
    status: "Outpatient",
  });

  useEffect(() => {
    const savedPatients = localStorage.getItem("patients");

    if (savedPatients) {
      setPatients(JSON.parse(savedPatients));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("patients", JSON.stringify(patients));
  }, [patients]);

  const addPatient = () => {
    if (!form.name || !form.age || !form.disease) {
      alert("Please fill all required fields");
      return;
    }

    const newPatient = {
      id: `PAT-${Date.now().toString().slice(-4)}`,
      ...form,
    };

    setPatients([...patients, newPatient]);

    setForm({
      name: "",
      age: "",
      gender: "",
      disease: "",
      doctor: "",
      status: "Outpatient",
    });
  };

  const deletePatient = (id) => {
    setPatients(patients.filter((patient) => patient.id !== id));
  };

  const filteredPatients = patients.filter((patient) =>
    patient.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="dashboard">
      {/* Header */}
      <div className="patient-header">
        <div>
          <h2>Patients Management</h2>
          <p>Manage hospital patient records</p>
        </div>
      </div>

      {/* Stats */}
      <div className="patient-stats">
        <div className="stat-box">
          <h4>Total Patients</h4>
          <h2>{patients.length}</h2>
        </div>

        <div className="stat-box">
          <h4>Admitted</h4>
          <h2>
            {
              patients.filter(
                (patient) => patient.status === "Admitted"
              ).length
            }
          </h2>
        </div>

        <div className="stat-box">
          <h4>Outpatient</h4>
          <h2>
            {
              patients.filter(
                (patient) => patient.status === "Outpatient"
              ).length
            }
          </h2>
        </div>

        <div className="stat-box">
          <h4>Doctors Assigned</h4>
          <h2>
            {new Set(patients.map((p) => p.doctor)).size}
          </h2>
        </div>
      </div>

      {/* Add Patient */}
      <div className="card">
        <h3>Add Patient</h3>

        <div className="form-grid">
          <input
            type="text"
            placeholder="Patient Name"
            value={form.name}
            onChange={(e) =>
              setForm({ ...form, name: e.target.value })
            }
          />

          <input
            type="number"
            placeholder="Age"
            value={form.age}
            onChange={(e) =>
              setForm({ ...form, age: e.target.value })
            }
          />

          <input
            type="text"
            placeholder="Gender"
            value={form.gender}
            onChange={(e) =>
              setForm({ ...form, gender: e.target.value })
            }
          />

          <input
            type="text"
            placeholder="Disease"
            value={form.disease}
            onChange={(e) =>
              setForm({ ...form, disease: e.target.value })
            }
          />

          <input
            type="text"
            placeholder="Doctor"
            value={form.doctor}
            onChange={(e) =>
              setForm({ ...form, doctor: e.target.value })
            }
          />

          <select
            value={form.status}
            onChange={(e) =>
              setForm({ ...form, status: e.target.value })
            }
          >
            <option>Outpatient</option>
            <option>Admitted</option>
            <option>Critical</option>
          </select>
        </div>

        <button
          className="add-btn"
          onClick={addPatient}
        >
          Add Patient
        </button>
      </div>

      {/* Search */}
      <div className="card">
        <input
          className="search-box"
          type="text"
          placeholder="Search Patient..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <table className="patient-table">
          <thead>
            <tr>
              <th>Patient</th>
              <th>ID</th>
              <th>Age</th>
              <th>Disease</th>
              <th>Doctor</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {filteredPatients.map((patient) => (
              <tr key={patient.id}>
                <td>
                  <div className="patient-info">
                    <div className="avatar">
                      {patient.name.charAt(0).toUpperCase()}
                    </div>

                    <div>
                      <strong>{patient.name}</strong>
                    </div>
                  </div>
                </td>

                <td>{patient.id}</td>

                <td>{patient.age}</td>

                <td>{patient.disease}</td>

                <td>{patient.doctor}</td>

                <td>
                  <span
                    className={`status ${
                      patient.status === "Admitted"
                        ? "admitted"
                        : patient.status === "Critical"
                        ? "critical"
                        : "outpatient"
                    }`}
                  >
                    {patient.status}
                  </span>
                </td>

                <td>
                  <button
                    className="delete-btn"
                    onClick={() =>
                      deletePatient(patient.id)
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
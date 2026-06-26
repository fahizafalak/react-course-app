import { useState, useEffect } from "react";

export default function Doctors() {
  const [doctors, setDoctors] = useState([]);
  const [search, setSearch] = useState("");

  const [form, setForm] = useState({
    name: "",
    specialization: "",
    experience: "",
    phone: "",
  });

  useEffect(() => {
    const saved = localStorage.getItem("doctors");

    if (saved) {
      setDoctors(JSON.parse(saved));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("doctors", JSON.stringify(doctors));
  }, [doctors]);

  const addDoctor = () => {
    if (!form.name || !form.specialization) {
      alert("Fill all fields");
      return;
    }

    const newDoctor = {
      id: `DOC-${Date.now().toString().slice(-4)}`,
      ...form,
    };

    setDoctors([...doctors, newDoctor]);

    setForm({
      name: "",
      specialization: "",
      experience: "",
      phone: "",
    });
  };

  const deleteDoctor = (id) => {
    setDoctors(doctors.filter((d) => d.id !== id));
  };

  const filteredDoctors = doctors.filter((doctor) =>
    doctor.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="dashboard">
      <h1>Doctors Management</h1>

      <div className="patient-stats">
        <div className="stat-box">
          <h4>Total Doctors</h4>
          <h2>{doctors.length}</h2>
        </div>

        <div className="stat-box">
          <h4>Departments</h4>
          <h2>
            {new Set(
              doctors.map((d) => d.specialization)
            ).size}
          </h2>
        </div>
      </div>

      <div className="card">
        <h3>Add Doctor</h3>

        <div className="form-grid">
          <input
            placeholder="Doctor Name"
            value={form.name}
            onChange={(e) =>
              setForm({ ...form, name: e.target.value })
            }
          />

          <input
            placeholder="Specialization"
            value={form.specialization}
            onChange={(e) =>
              setForm({
                ...form,
                specialization: e.target.value,
              })
            }
          />

          <input
            placeholder="Experience"
            value={form.experience}
            onChange={(e) =>
              setForm({
                ...form,
                experience: e.target.value,
              })
            }
          />

          <input
            placeholder="Phone"
            value={form.phone}
            onChange={(e) =>
              setForm({
                ...form,
                phone: e.target.value,
              })
            }
          />
        </div>

        <button
          className="add-btn"
          onClick={addDoctor}
        >
          Add Doctor
        </button>
      </div>

      <div className="card">
        <input
          className="search-box"
          placeholder="Search Doctor..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <table className="patient-table">
          <thead>
            <tr>
              <th>Doctor</th>
              <th>ID</th>
              <th>Specialization</th>
              <th>Experience</th>
              <th>Phone</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {filteredDoctors.map((doctor) => (
              <tr key={doctor.id}>
                <td>
                  <div className="patient-info">
                    <div className="avatar">
                      {doctor.name.charAt(0)}
                    </div>

                    <strong>{doctor.name}</strong>
                  </div>
                </td>

                <td>{doctor.id}</td>
                <td>{doctor.specialization}</td>
                <td>{doctor.experience}</td>
                <td>{doctor.phone}</td>

                <td>
                  <button
                    className="delete-btn"
                    onClick={() =>
                      deleteDoctor(doctor.id)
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
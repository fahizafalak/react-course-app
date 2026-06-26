import { useState, useEffect } from "react";
import "./Patients.css";

export default function Appointments() {
  const [appointments, setAppointments] = useState([]);

  const [form, setForm] = useState({
    patient: "",
    doctor: "",
    date: "",
    time: "",
    status: "Scheduled",
  });

  useEffect(() => {
    const saved = localStorage.getItem("appointments");

    if (saved) {
      setAppointments(JSON.parse(saved));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(
      "appointments",
      JSON.stringify(appointments)
    );
  }, [appointments]);

  const addAppointment = () => {
    if (
      !form.patient ||
      !form.doctor ||
      !form.date ||
      !form.time
    ) {
      alert("Fill all fields");
      return;
    }

    const newAppointment = {
      id: `APT-${Date.now().toString().slice(-4)}`,
      ...form,
    };

    setAppointments([
      ...appointments,
      newAppointment,
    ]);

    setForm({
      patient: "",
      doctor: "",
      date: "",
      time: "",
      status: "Scheduled",
    });
  };

  const deleteAppointment = (id) => {
    setAppointments(
      appointments.filter((a) => a.id !== id)
    );
  };

  return (
    <div className="dashboard">
      <h1>Appointments</h1>

      <div className="patient-stats">
        <div className="stat-box">
          <h4>Total Appointments</h4>
          <h2>{appointments.length}</h2>
        </div>

        <div className="stat-box">
          <h4>Scheduled</h4>
          <h2>
            {
              appointments.filter(
                (a) => a.status === "Scheduled"
              ).length
            }
          </h2>
        </div>

        <div className="stat-box">
          <h4>Completed</h4>
          <h2>
            {
              appointments.filter(
                (a) => a.status === "Completed"
              ).length
            }
          </h2>
        </div>

        <div className="stat-box">
          <h4>Cancelled</h4>
          <h2>
            {
              appointments.filter(
                (a) => a.status === "Cancelled"
              ).length
            }
          </h2>
        </div>
      </div>

      <div className="card">
        <h3>Book Appointment</h3>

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
            type="date"
            value={form.date}
            onChange={(e) =>
              setForm({
                ...form,
                date: e.target.value,
              })
            }
          />

          <input
            type="time"
            value={form.time}
            onChange={(e) =>
              setForm({
                ...form,
                time: e.target.value,
              })
            }
          />

          <select
            value={form.status}
            onChange={(e) =>
              setForm({
                ...form,
                status: e.target.value,
              })
            }
          >
            <option>Scheduled</option>
            <option>Completed</option>
            <option>Cancelled</option>
          </select>
        </div>

        <button
          className="add-btn"
          onClick={addAppointment}
        >
          Book Appointment
        </button>
      </div>

      <div className="card">
        <table className="patient-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Patient</th>
              <th>Doctor</th>
              <th>Date</th>
              <th>Time</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {appointments.map((appt) => (
              <tr key={appt.id}>
                <td>{appt.id}</td>
                <td>{appt.patient}</td>
                <td>{appt.doctor}</td>
                <td>{appt.date}</td>
                <td>{appt.time}</td>
                <td>{appt.status}</td>

                <td>
                  <button
                    className="delete-btn"
                    onClick={() =>
                      deleteAppointment(appt.id)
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

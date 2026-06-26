import { useState, useEffect } from "react";
import "./Billing.css";

export default function Billing() {
  const [bills, setBills] = useState([]);

  const [form, setForm] = useState({
    patient: "",
    consultation: "",
    medicine: "",
    tests: "",
    status: "Pending",
  });

  useEffect(() => {
    const saved = localStorage.getItem("bills");

    if (saved) {
      setBills(JSON.parse(saved));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("bills", JSON.stringify(bills));
  }, [bills]);

  const addBill = () => {
    if (!form.patient) {
      alert("Enter patient name");
      return;
    }

    const consultation =
      Number(form.consultation) || 0;

    const medicine =
      Number(form.medicine) || 0;

    const tests =
      Number(form.tests) || 0;

    const total =
      consultation + medicine + tests;

    const newBill = {
      id: `INV-${Date.now()
        .toString()
        .slice(-4)}`,
      patient: form.patient,
      consultation,
      medicine,
      tests,
      total,
      status: form.status,
      date: new Date().toLocaleDateString(),
    };

    setBills([...bills, newBill]);

    setForm({
      patient: "",
      consultation: "",
      medicine: "",
      tests: "",
      status: "Pending",
    });
  };

  const deleteBill = (id) => {
    setBills(
      bills.filter((bill) => bill.id !== id)
    );
  };

  const totalRevenue = bills.reduce(
    (sum, bill) => sum + bill.total,
    0
  );

  return (
    <div className="dashboard">
      <h1>Billing Management</h1>

      <div className="patient-stats">
        <div className="stat-box">
          <h4>Total Bills</h4>
          <h2>{bills.length}</h2>
        </div>

        <div className="stat-box">
          <h4>Total Revenue</h4>
          <h2>${totalRevenue}</h2>
        </div>

        <div className="stat-box">
          <h4>Paid Bills</h4>
          <h2>
            {
              bills.filter(
                (bill) => bill.status === "Paid"
              ).length
            }
          </h2>
        </div>

        <div className="stat-box">
          <h4>Pending Bills</h4>
          <h2>
            {
              bills.filter(
                (bill) =>
                  bill.status === "Pending"
              ).length
            }
          </h2>
        </div>
      </div>

      <div className="card">
        <h3>Create Invoice</h3>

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
            type="number"
            placeholder="Consultation Fee"
            value={form.consultation}
            onChange={(e) =>
              setForm({
                ...form,
                consultation:
                  e.target.value,
              })
            }
          />

          <input
            type="number"
            placeholder="Medicine Fee"
            value={form.medicine}
            onChange={(e) =>
              setForm({
                ...form,
                medicine: e.target.value,
              })
            }
          />

          <input
            type="number"
            placeholder="Test Fee"
            value={form.tests}
            onChange={(e) =>
              setForm({
                ...form,
                tests: e.target.value,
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
            <option>Pending</option>
            <option>Paid</option>
          </select>
        </div>

        <button
          className="add-btn"
          onClick={addBill}
        >
          Generate Invoice
        </button>
      </div>

      <div className="card">
        <table className="patient-table">
          <thead>
            <tr>
              <th>Invoice</th>
              <th>Patient</th>
              <th>Date</th>
              <th>Total</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {bills.map((bill) => (
              <tr key={bill.id}>
                <td>{bill.id}</td>
                <td>{bill.patient}</td>
                <td>{bill.date}</td>
                <td>${bill.total}</td>

                <td>
                  <span
                    className={`status ${
                      bill.status === "Paid"
                        ? "admitted"
                        : "critical"
                    }`}
                  >
                    {bill.status}
                  </span>
                </td>

                <td>
                  <button
                    className="delete-btn"
                    onClick={() =>
                      deleteBill(bill.id)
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
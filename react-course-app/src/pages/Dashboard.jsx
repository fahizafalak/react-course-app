import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
} from "recharts";

import "./Dashboard.css";

const revenueData = [
  { month: "Jan", revenue: 40 },
  { month: "Feb", revenue: 65 },
  { month: "Mar", revenue: 85 },
  { month: "Apr", revenue: 95 },
  { month: "May", revenue: 130 },
  { month: "Jun", revenue: 160 },
];

const admissionData = [
  { day: "Mon", count: 20 },
  { day: "Tue", count: 35 },
  { day: "Wed", count: 18 },
  { day: "Thu", count: 40 },
  { day: "Fri", count: 55 },
  { day: "Sat", count: 28 },
  { day: "Sun", count: 12 },
];

const departmentData = [
  { name: "Cardiology", value: 4 },
  { name: "Neurology", value: 1 },
  { name: "Pediatrics", value: 1 },
  { name: "Orthopedics", value: 1 },
  { name: "Oncology", value: 1 },
  { name: "Dermatology", value: 1 },
];

const COLORS = [
  "#2563eb",
  "#10b981",
  "#f59e0b",
  "#ef4444",
  "#8b5cf6",
  "#06b6d4",
];

export default function Dashboard() {
  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <div>
          <h1>Dashboard</h1>
          <p>Hospital performance overview</p>
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <h4>Total Patients</h4>
          <h2>9</h2>
          <span className="positive">+2.1%</span>
        </div>

        <div className="stat-card">
          <h4>Total Doctors</h4>
          <h2>6</h2>
          <span className="positive">+12.6%</span>
        </div>

        <div className="stat-card">
          <h4>Revenue (MTD)</h4>
          <h2>$2.6k</h2>
          <span className="positive">+3.4%</span>
        </div>

        <div className="stat-card">
          <h4>Appointments Today</h4>
          <h2>6</h2>
        </div>
      </div>

      <div className="chart-grid">
        <div className="card">
          <h3>Revenue Overview</h3>

          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={revenueData}>
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="revenue"
                stroke="#2563eb"
                strokeWidth={3}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="card">
          <h3>Patients by Department</h3>

          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={departmentData}
                dataKey="value"
                outerRadius={100}
              >
                {departmentData.map((entry, index) => (
                  <Cell
                    key={index}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="chart-grid">
        <div className="card">
          <h3>Admissions This Week</h3>

          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={admissionData}>
              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="count" fill="#2563eb" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="card">
          <h3>Activity Feed</h3>

          <div className="activity">
            <p><strong>New patient admitted</strong></p>
            <span>Eleanor Whitfield · Cardiology</span>
          </div>

          <div className="activity">
            <p><strong>Appointment completed</strong></p>
            <span>Priya Raman with Dr. Romero</span>
          </div>

          <div className="activity">
            <p><strong>Invoice paid</strong></p>
            <span>INV-5004 · $1730</span>
          </div>

          <div className="activity">
            <p><strong>Critical case flagged</strong></p>
            <span>Mei Tanaka · Oncology</span>
          </div>
        </div>
      </div>

      <div className="card">
        <h3>Recent Patients</h3>

        <table className="patient-table">
          <thead>
            <tr>
              <th>Patient</th>
              <th>Age/Gender</th>
              <th>Disease</th>
              <th>Doctor</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <td>Eleanor Whitfield</td>
              <td>64 / Female</td>
              <td>Hypertension</td>
              <td>Dr. Amelia Chen</td>
              <td>Admitted</td>
            </tr>

            <tr>
              <td>Jonas Becker</td>
              <td>41 / Male</td>
              <td>Migraine</td>
              <td>Dr. Marcus Patel</td>
              <td>Outpatient</td>
            </tr>

            <tr>
              <td>Priya Raman</td>
              <td>7 / Female</td>
              <td>Asthma</td>
              <td>Dr. Sofia Romero</td>
              <td>Outpatient</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
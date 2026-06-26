import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

import "./Reports.css";

export default function Reports() {
  const revenueData = [
    { month: "Jan", revenue: 40 },
    { month: "Feb", revenue: 65 },
    { month: "Mar", revenue: 80 },
    { month: "Apr", revenue: 90 },
    { month: "May", revenue: 120 },
    { month: "Jun", revenue: 150 },
  ];

  const departmentData = [
    { name: "Cardiology", value: 4 },
    { name: "Neurology", value: 2 },
    { name: "Pediatrics", value: 3 },
    { name: "Orthopedics", value: 2 },
  ];

  const COLORS = [
    "#2563eb",
    "#10b981",
    "#f59e0b",
    "#8b5cf6",
  ];

  return (
    <div className="reports">
      <h1>Hospital Reports</h1>

      <div className="report-cards">
        <div className="report-card">
          <h4>Total Patients</h4>
          <h2>125</h2>
        </div>

        <div className="report-card">
          <h4>Total Doctors</h4>
          <h2>18</h2>
        </div>

        <div className="report-card">
          <h4>Appointments</h4>
          <h2>94</h2>
        </div>

        <div className="report-card">
          <h4>Total Revenue</h4>
          <h2>$25,600</h2>
        </div>
      </div>

      <div className="chart-box">
        <h3>Revenue Overview</h3>

        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={revenueData}>
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="revenue" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="chart-box">
        <h3>Patients by Department</h3>

        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={departmentData}
              dataKey="value"
              outerRadius={100}
              label
            >
              {departmentData.map((entry, index) => (
                <Cell
                  key={index}
                  fill={COLORS[index]}
                />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
// src/components/Variants.js
import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Legend,
  PieChart,
  Pie,
  Cell,
} from "recharts";

// Mock data with origin and full detail
const variantData = [
  {
    name: "Alpha (B.1.1.7)",
    origin: "United Kingdom",
    cases: 200_000_000,
    deaths: 1_000_000,
    countries: 193,
    peak: "2020–2021",
  },
  {
    name: "Delta (B.1.617.2)",
    origin: "India",
    cases: 300_000_000,
    deaths: 2_000_000,
    countries: 163,
    peak: "2021–2022",
  },
  {
    name: "Omicron (BA.1–XBB)",
    origin: "South Africa",
    cases: 180_000_000,
    deaths: 900_000,
    countries: 197,
    peak: "2022–2024",
  },
  {
    name: "Beta (B.1.351)",
    origin: "South Africa",
    cases: 50_000_000,
    deaths: 500_000,
    countries: 100,
    peak: "2020–2021",
  },
  {
    name: "Gamma (P.1)",
    origin: "Brazil",
    cases: 30_000_000,
    deaths: 200_000,
    countries: 90,
    peak: "2020–2021",
  },
];

const COLORS = ["#3b82f6", "#ef4444", "#10b981", "#f59e0b", "#8b5cf6"];

function Variants() {
  return (
    <div className="p-6 bg-white shadow-xl rounded-xl">
      <h2 className="text-3xl font-bold text-center text-indigo-700 mb-6">
        🧬 COVID-19 Variant Impact Overview
      </h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Bar Chart: Cases & Deaths */}
        <ResponsiveContainer width="100%" height={350}>
          <BarChart data={variantData} margin={{ left: 20, right: 20 }}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" tick={{ fontSize: 10 }} />
            <YAxis />
            <Tooltip formatter={(value) => value.toLocaleString()} />
            <Legend />
            <Bar dataKey="cases" fill="#3b82f6" name="Cases" />
            <Bar dataKey="deaths" fill="#ef4444" name="Deaths" />
          </BarChart>
        </ResponsiveContainer>

        {/* Pie Chart: Case Distribution */}
        <ResponsiveContainer width="100%" height={350}>
          <PieChart>
            <Pie
              data={variantData}
              dataKey="cases"
              nameKey="name"
              cx="50%"
              cy="50%"
              outerRadius={110}
              label={({ name }) => name.split(" ")[0]}
            >
              {variantData.map((entry, index) => (
                <Cell key={index} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip formatter={(value) => value.toLocaleString()} />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* Table View */}
      <div className="mt-10 overflow-auto">
        <h3 className="text-xl font-semibold mb-4 text-gray-700">
          📋 Variant Comparison Table
        </h3>
        <table className="w-full text-sm border border-gray-200">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-2 text-left">Variant</th>
              <th className="p-2 text-left">Origin</th>
              <th className="p-2 text-left">Cases</th>
              <th className="p-2 text-left">Deaths</th>
              <th className="p-2 text-left">Countries</th>
              <th className="p-2 text-left">Peak</th>
            </tr>
          </thead>
          <tbody>
            {variantData.map((variant) => (
              <tr key={variant.name} className="border-t">
                <td className="p-2 font-medium">{variant.name}</td>
                <td className="p-2">{variant.origin}</td>
                <td className="p-2">{variant.cases.toLocaleString()}</td>
                <td className="p-2 text-red-600">{variant.deaths.toLocaleString()}</td>
                <td className="p-2">{variant.countries}</td>
                <td className="p-2">{variant.peak}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Variants;

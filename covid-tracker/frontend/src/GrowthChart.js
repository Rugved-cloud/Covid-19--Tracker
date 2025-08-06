// src/components/GrowthChart.js
import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  LabelList,
} from "recharts";

const rawData = [
  { year: 2019, cases: 50_000 },
  { year: 2020, cases: 80_000_000 },
  { year: 2021, cases: 230_000_000 },
  { year: 2022, cases: 370_000_000 },
  { year: 2023, cases: 450_000_000 },
  { year: 2024, cases: 510_000_000 },
  { year: 2025, cases: 550_000_000 },
];

// Add percentage increase to each year from previous year
const dataWithGrowth = rawData.map((item, index, arr) => {
  if (index === 0) {
    return { ...item, growth: 0 };
  }
  const prev = arr[index - 1].cases;
  const growth = ((item.cases - prev) / prev) * 100;
  return { ...item, growth: growth.toFixed(2) };
});

function GrowthChart() {
  return (
    <div className="p-6 bg-white rounded-xl shadow-md">
      <h2 className="text-3xl font-bold text-center text-blue-700 mb-6">
        📈 Growth of COVID-19 Cases by Year
      </h2>

      <ResponsiveContainer width="100%" height={350}>
        <LineChart data={dataWithGrowth}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="year" />
          <YAxis />
          <Tooltip
            formatter={(value, name) =>
              name === "growth"
                ? `${value}% growth`
                : value.toLocaleString()
            }
          />
          <Line
            type="monotone"
            dataKey="cases"
            stroke="#3b82f6"
            strokeWidth={2}
            name="Cases"
          >
            <LabelList
              dataKey="growth"
              position="top"
              formatter={(val) => (val > 0 ? `+${val}%` : `${val}%`)}
            />
          </Line>
        </LineChart>
      </ResponsiveContainer>

      <div className="mt-8 overflow-auto">
        <h3 className="text-xl font-semibold mb-3 text-gray-700">
          🧾 Yearly Case Growth Table
        </h3>
        <table className="w-full text-sm border border-gray-300">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-2">Year</th>
              <th className="p-2">Cases</th>
              <th className="p-2">Growth (%)</th>
            </tr>
          </thead>
          <tbody>
            {dataWithGrowth.map((item) => (
              <tr key={item.year} className="border-t">
                <td className="p-2 font-semibold">{item.year}</td>
                <td className="p-2">{item.cases.toLocaleString()}</td>
                <td
                  className={`p-2 ${
                    item.growth > 0 ? "text-green-600" : "text-gray-500"
                  }`}
                >
                  {item.year === 2019 ? "N/A" : `${item.growth}%`}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default GrowthChart;

// src/components/TopCountries.js
import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

function TopCountries() {
  const [countriesData, setCountriesData] = useState([]);

  useEffect(() => {
    axios
      .get("https://disease.sh/v3/covid-19/countries?sort=cases")
      .then((res) => {
        const top10 = res.data
          .filter((country) => country.country !== "China") // exclude China
          .slice(0, 10);
        setCountriesData(top10);
      })
      .catch((err) => console.error("Error fetching top countries data", err));
  }, []);

  return (
    <div className="p-6 bg-white rounded-xl shadow-md my-8">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">
        🌍 Top 10 Countries by COVID-19 Cases (Excl. China)
      </h2>

      {/* Bar Chart */}
      <ResponsiveContainer width="100%" height={400}>
        <BarChart
          data={countriesData}
          layout="vertical"
          margin={{ top: 20, right: 30, left: 150, bottom: 20 }} // increased left
        >
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis type="number" />
          <YAxis
            dataKey="country"
            type="category"
            width={140} // 👈 add this line to allocate space
          />
          <Tooltip formatter={(value) => value.toLocaleString()} />
          <Bar dataKey="cases" fill="#3b82f6" name="Cases" />
        </BarChart>
      </ResponsiveContainer>

      {/* Table */}
      <div className="mt-6 overflow-x-auto">
        <table className="w-full text-sm text-left border border-gray-200">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-2">Flag</th>
              <th className="p-2">Country</th>
              <th className="p-2">Cases</th>
              <th className="p-2">Deaths</th>
              <th className="p-2">Recovered</th>
            </tr>
          </thead>
          <tbody>
            {countriesData.map((c) => (
              <tr key={c.country} className="border-t">
                <td className="p-2">
                  <img
                    src={c.countryInfo.flag}
                    alt={c.country}
                    className="w-6 h-4 rounded"
                  />
                </td>
                <td className="p-2">{c.country}</td>
                <td className="p-2">{c.cases.toLocaleString()}</td>
                <td className="p-2 text-red-500">{c.deaths.toLocaleString()}</td>
                <td className="p-2 text-green-600">
                  {c.recovered?.toLocaleString() ?? "N/A"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default TopCountries;

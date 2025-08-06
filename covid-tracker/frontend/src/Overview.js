// src/components/Overview.js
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
  Legend,
} from "recharts";

function Overview() {
  const [covidData, setCovidData] = useState(null);
  const [countries, setCountries] = useState([]);
  const [selectedCountry, setSelectedCountry] = useState("global");

  // Fetch country list
  useEffect(() => {
    axios
      .get("https://disease.sh/v3/covid-19/countries")
      .then((res) => {
        setCountries(res.data);
      })
      .catch((err) => {
        console.error("Failed to fetch country list", err);
      });
  }, []);

  // Fetch data based on selected country
  useEffect(() => {
    const fetchData = async () => {
      try {
        const url =
          selectedCountry === "global"
            ? "https://disease.sh/v3/covid-19/all"
            : `https://disease.sh/v3/covid-19/countries/${selectedCountry}`;
        const res = await axios.get(url);
        setCovidData(res.data);
      } catch (err) {
        console.error("Error fetching COVID data:", err);
      }
    };

    fetchData();
  }, [selectedCountry]);

  const chartData = covidData
    ? [
        { name: "Cases", value: covidData.cases },
        { name: "Deaths", value: covidData.deaths },
        { name: "Recovered", value: covidData.recovered },
      ]
    : [];

  const deathPercentage = covidData
    ? ((covidData.deaths / covidData.cases) * 100).toFixed(2)
    : 0;

  const recoveryPercentage = covidData
    ? ((covidData.recovered / covidData.cases) * 100).toFixed(2)
    : 0;

  return (
    <div className="p-6 bg-white rounded-xl shadow-md">
      <h2 className="text-3xl font-bold text-center text-blue-700 mb-6">
        🌍 COVID-19 Overview
      </h2>

      {/* Country Selector */}
      <div className="mb-6 flex justify-center">
        <select
          className="border border-gray-300 rounded-md p-2 text-lg w-full max-w-sm"
          value={selectedCountry}
          onChange={(e) => setSelectedCountry(e.target.value)}
        >
          <option value="global">🌐 Global</option>
          {countries.map((c) => (
            <option key={c.country} value={c.country}>
              {c.country}
            </option>
          ))}
        </select>
      </div>

      {/* Stats & Chart */}
      {covidData ? (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center mb-8">
            <div className="bg-blue-100 text-blue-700 p-4 rounded-xl">
              <p className="text-md font-semibold">Cases</p>
              <p className="text-xl font-bold">
                {covidData.cases.toLocaleString()}
              </p>
            </div>
            <div className="bg-red-100 text-red-700 p-4 rounded-xl">
              <p className="text-md font-semibold">Deaths</p>
              <p className="text-xl font-bold">
                {covidData.deaths.toLocaleString()} ({deathPercentage}%)
              </p>
            </div>
            <div className="bg-green-100 text-green-700 p-4 rounded-xl">
              <p className="text-md font-semibold">Recovered</p>
              <p className="text-xl font-bold">
                {covidData.recovered.toLocaleString()} ({recoveryPercentage}%)
              </p>
            </div>
          </div>

          {/* Bar Chart */}
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip
                formatter={(value) => value.toLocaleString()}
                cursor={{ fill: "#f1f5f9" }}
              />
              <Legend />
              <Bar dataKey="value" fill="#4299e1" />
            </BarChart>
          </ResponsiveContainer>
        </>
      ) : (
        <p className="text-center text-gray-600 text-lg">Loading data...</p>
      )}
    </div>
  );
}

export default Overview;

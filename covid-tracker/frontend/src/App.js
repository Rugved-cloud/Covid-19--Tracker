// src/App.js
import React, { useState } from "react";
import Overview from "./Overview";
import TopCountries from "./TopCountries";
import GrowthChart from "./GrowthChart";
import Variants from "./Variants";

const tabs = ["Overview", "Top 10 Countries", "Growth", "Variants"];

function App() {
  const [activeTab, setActiveTab] = useState("Overview");

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-4xl font-bold text-center text-blue-700 mb-6">
        🦠 COVID-19 Tracker Dashboard
      </h1>

      {/* Tab Buttons */}
      <div className="flex justify-center space-x-4 mb-8">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 rounded-lg text-lg font-medium ${
              activeTab === tab
                ? "bg-blue-600 text-white"
                : "bg-white text-blue-600 border border-blue-600"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        {activeTab === "Overview" && <Overview />}
        {activeTab === "Top 10 Countries" && <TopCountries />}
        {activeTab === "Growth" && <GrowthChart />}
        {activeTab === "Variants" && <Variants />}
      </div>
    </div>
  );
}

export default App;

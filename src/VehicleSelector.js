
import React, { useState, useEffect } from "react";
import dropdownData from "./vehicle_dropdown_data_v2.json";

const VehicleSelector = ({ onSelection }) => {
  const [make, setMake] = useState("");
  const [model, setModel] = useState("");
  const [modelNumber, setModelNumber] = useState("");
  const [fuel, setFuel] = useState("");

  const makes = Object.keys(dropdownData);
  const models = make ? Object.keys(dropdownData[make]) : [];
  const modelNumbers = make && model ? Object.keys(dropdownData[make][model]) : [];
  const fuels = make && model && modelNumber ? Object.keys(dropdownData[make][model][modelNumber]) : [];
  const crsp = make && model && modelNumber && fuel
    ? dropdownData[make][model][modelNumber][fuel]
    : "";

  useEffect(() => {
    if (crsp) {
      onSelection({ make, model, modelNumber, fuel, crsp });
    }
  }, [crsp]);

  return (
    <div className="vehicle-dropdowns">
      <label>
        Make:
        <select value={make} onChange={(e) => { setMake(e.target.value); setModel(""); setModelNumber(""); setFuel(""); }}>
          <option value="">Select Make</option>
          {makes.map((m) => <option key={m} value={m}>{m}</option>)}
        </select>
      </label>

      <label>
        Model:
        <select value={model} onChange={(e) => { setModel(e.target.value); setModelNumber(""); setFuel(""); }}>
          <option value="">Select Model</option>
          {models.map((m) => <option key={m} value={m}>{m}</option>)}
        </select>
      </label>

      <label>
        Model Number:
        <select value={modelNumber} onChange={(e) => { setModelNumber(e.target.value); setFuel(""); }}>
          <option value="">Select Model Number</option>
          {modelNumbers.map((mn) => <option key={mn} value={mn}>{mn}</option>)}
        </select>
      </label>

      <label>
        Fuel Type:
        <select value={fuel} onChange={(e) => setFuel(e.target.value)}>
          <option value="">Select Fuel</option>
          {fuels.map((f) => <option key={f} value={f}>{f}</option>)}
        </select>
      </label>

      {crsp && (
        <div className="crsp-output">
          <strong>CRSP Value (KES):</strong> {crsp.toLocaleString()}
        
      <label>
        Year of Manufacture:
        <select onChange={(e) => onSelection(prev => ({ ...prev, year: e.target.value }))}>
          <option value="">Select Year</option>
          {Array.from({ length: 21 }, (_, i) => 2005 + i).map((year) => (
            <option key={year} value={year}>{year}</option>
          ))}
        </select>
      </label>

      <label>
        Month of Manufacture:
        <select onChange={(e) => onSelection(prev => ({ ...prev, month: e.target.value }))}>
          <option value="">Select Month</option>
          {[
            "January", "February", "March", "April", "May", "June",
            "July", "August", "September", "October", "November", "December"
          ].map((month, idx) => (
            <option key={idx + 1} value={idx + 1}>{month}</option>
          ))}
        </select>
      </label>
    </div>

      )}
    
      <label>
        Year of Manufacture:
        <select onChange={(e) => onSelection(prev => ({ ...prev, year: e.target.value }))}>
          <option value="">Select Year</option>
          {Array.from({ length: 21 }, (_, i) => 2005 + i).map((year) => (
            <option key={year} value={year}>{year}</option>
          ))}
        </select>
      </label>

      <label>
        Month of Manufacture:
        <select onChange={(e) => onSelection(prev => ({ ...prev, month: e.target.value }))}>
          <option value="">Select Month</option>
          {[
            "January", "February", "March", "April", "May", "June",
            "July", "August", "September", "October", "November", "December"
          ].map((month, idx) => (
            <option key={idx + 1} value={idx + 1}>{month}</option>
          ))}
        </select>
      </label>
    </div>

  );
};

export default VehicleSelector;

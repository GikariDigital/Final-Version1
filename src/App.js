
import React, { useState } from "react";
import VehicleSelector from "./VehicleSelector";

function App() {
  const [selection, setSelection] = useState({});

  return (
    <div className="App">
      <h1>Kenya Vehicle Import Tax Calculator</h1>
      <VehicleSelector onSelection={setSelection} />
      {selection.crsp && (
        <div>
          <h2>Selection Summary</h2>
          <pre>{JSON.stringify(selection, null, 2)}</pre>
        </div>
      )}
    </div>
  );
}

export default App;

// frontend/src/components/QRScanner.jsx

import React, { useState } from "react";

const QRScanner = () => {
  const [result, setResult] = useState("");

  const handleScan = () => {
    // simulação de leitura de QR Code
    const fakeQR = JSON.stringify({
      student_id: 1,
      route_id: 1,
      timestamp: new Date().toISOString(),
    });

    setResult(fakeQR);
  };

  return (
    <div style={styles.container}>
      <h3>Check-in QR Code</h3>

      <button onClick={handleScan} style={styles.button}>
        Simular Leitura
      </button>

      {result && (
        <pre style={styles.result}>
          {result}
        </pre>
      )}
    </div>
  );
};

const styles = {
  container: {
    padding: "10px",
  },
  button: {
    padding: "10px",
    marginTop: "10px",
    cursor: "pointer",
  },
  result: {
    marginTop: "10px",
    backgroundColor: "#f4f4f4",
    padding: "10px",
  },
};

export default QRScanner;
// frontend/src/hooks/useTracking.js

import { useEffect, useState } from "react";
import { simulateTrackingUpdate } from "../services/trackingService";

const useTracking = () => {
  const [status, setStatus] = useState("INICIANDO");

  useEffect(() => {
    const interval = simulateTrackingUpdate(setStatus);

    return () => clearInterval(interval);
  }, []);

  return {
    status,
  };
};

export default useTracking;
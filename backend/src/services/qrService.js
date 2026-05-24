// backend/src/services/qrService.js

const generateQRData = (studentId, routeId) => {
  const data = {
    student_id: studentId,
    route_id: routeId,
    timestamp: new Date().toISOString(),
  };

  return Buffer.from(JSON.stringify(data)).toString("base64");
};

const decodeQRData = (qrString) => {
  try {
    const decoded = Buffer.from(qrString, "base64").toString("utf-8");
    return JSON.parse(decoded);
  } catch (error) {
    return null;
  }
};

module.exports = {
  generateQRData,
  decodeQRData,
};
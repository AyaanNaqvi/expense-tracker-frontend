// Backend address. Defaults to the deployed Render backend;
// set REACT_APP_API_URL (e.g. http://localhost:8080) to use a local one.
export const API_BASE =
  process.env.REACT_APP_API_URL || "https://expense-tracker-backend-jgkz.onrender.com";

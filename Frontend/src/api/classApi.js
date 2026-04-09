import axios from "axios";

const API = (import.meta.env.VITE_API_URL || "http://localhost:5000/api").replace(/\/$/, "");

export const fetchClasses = async () => {
  try {
    console.log(`Fetching classes from: ${API}/classes`);
    const res = await axios.get(`${API}/classes`);
    console.log("Classes API response:", res.data);
    return res.data;
  } catch (error) {
    console.error("Error fetching classes:", error);
    throw error;
  }
};

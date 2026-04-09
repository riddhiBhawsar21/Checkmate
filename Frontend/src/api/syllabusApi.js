import axios from "axios";

const API = (import.meta.env.VITE_API_URL || "http://localhost:5000/api").replace(/\/$/, "");

// ✅ Upload syllabus
export const uploadSyllabus = async (formData, token) => {
  const res = await axios.post(`${API}/syllabus`, formData, {
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "multipart/form-data",
    },
  });

  return res.data;
};

// ✅ Get syllabus
export const fetchSyllabus = async () => {
  const res = await axios.get(`${API}/syllabus`);
  return res.data;
};

// ✅ Delete syllabus
export const deleteSyllabus = async (id, token) => {
  const res = await axios.delete(`${API}/syllabus/${id}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return res.data;
};

// ✅ Update syllabus
export const updateSyllabus = async (id, formData, token) => {
  const res = await axios.put(`${API}/syllabus/${id}`, formData, {
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "multipart/form-data",
    },
  });
  return res.data;
};


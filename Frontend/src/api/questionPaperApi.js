import axios from "axios";

const API = (import.meta.env.VITE_API_URL || "http://localhost:5000/api").replace(/\/$/, "");

// ✅ Upload question paper
export const uploadQuestionPaper = async (formData, token) => {
  const res = await axios.post(`${API}/question-paper`, formData, {
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "multipart/form-data",
    },
  });

  return res.data;
};

// ✅ Get question papers
export const fetchQuestionPapers = async (filters = {}) => {
  const queryParams = new URLSearchParams();
  
  Object.keys(filters).forEach(key => {
    if (filters[key]) {
      queryParams.append(key, filters[key]);
    }
  });

  const res = await axios.get(`${API}/question-paper?${queryParams}`);
  return res.data;
};

// ✅ Delete question paper
export const deleteQuestionPaper = async (id, token) => {
  const res = await axios.delete(`${API}/question-paper/${id}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return res.data;
};

// ✅ Update question paper
export const updateQuestionPaper = async (id, formData, token) => {
  const res = await axios.put(`${API}/question-paper/${id}`, formData, {
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "multipart/form-data",
    },
  });
  return res.data;
};

import axios from "axios";

const API_URL = (import.meta.env.VITE_API_URL || "http://localhost:5000/api").replace(/\/$/, "");

export const uploadAnswerPaper = async (formData, token) => {
  try {
    const response = await axios.post(`${API_URL}/answer-papers`, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};

export const fetchAnswerPapers = async () => {
  try {
    const token = localStorage.getItem("token");
    const headers = {};
    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }
    
    const response = await axios.get(`${API_URL}/answer-papers`, {
      headers,
    });
    return response.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};

export const deleteAnswerPaper = async (id, token) => {
  try {
    const response = await axios.delete(`${API_URL}/answer-papers/${id}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};

export const updateAnswerPaper = async (id, formData, token) => {
  try {
    const response = await axios.put(`${API_URL}/answer-papers/${id}`, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};

export const getAnswerPaperById = async (id) => {
  try {
    const response = await axios.get(`${API_URL}/answer-papers/${id}`);
    return response.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};

export const checkAnswerPaper = async (id, token) => {
  try {
    const response = await axios.post(
      `${API_URL}/answer-papers/${id}/check`,
      {},
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
    return response.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};

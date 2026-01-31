
import axios from 'axios';

const API_URL = 'http://localhost:8000'; // Adjust if backend port differs

export const generateQuiz = async (url) => {
    try {
        const response = await axios.post(`${API_URL}/quiz/generate`, { url });
        return response.data;
    } catch (error) {
        throw error.response ? error.response.data : new Error('Network Error');
    }
};

export const getHistory = async () => {
    try {
        const response = await axios.get(`${API_URL}/quiz/history`);
        return response.data;
    } catch (error) {
        throw error.response ? error.response.data : new Error('Network Error');
    }
};

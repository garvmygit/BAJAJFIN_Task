import axios from 'axios';

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE || 'http://localhost:5000',
  headers: {
    'Content-Type': 'application/json',
  },
});

export async function submitHierarchy(rawText) {
  const lines = rawText
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);

  const response = await apiClient.post('/bfhl', { data: lines });
  return response.data;
}

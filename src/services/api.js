import axios from 'axios';

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000',
  timeout: 30000,
});

export async function analyzeResume({ resumeFile, jobDescription }) {
  const formData = new FormData();
  formData.append('resume', resumeFile);
  formData.append('jobDescription', jobDescription);

  try {
    const response = await apiClient.post('/analyze', formData);

    return response.data;
  } catch (error) {
    const message =
      error?.response?.data?.message ||
      error?.response?.data?.error ||
      'Resume analysis failed. Please try again.';

    throw new Error(message);
  }
}

export default apiClient;

import API from './api';

export const submitCase = async (formData) => {
  const { data } = await API.post('/cases', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return data;
};

export const getPublicCases = async (filters = {}) => {
  const { data } = await API.get('/cases/public', { params: filters });
  return data;
};

export const getCaseById = async (id) => {
  const { data } = await API.get(`/cases/${id}`);
  return data.data;
};

export const updateCaseStatus = async (id, status) => {
  const { data } = await API.patch(`/cases/${id}/status`, { status });
  return data.data;
};
import axios from 'axios';

const API = axios.create({
  baseURL: 'http://127.0.0.1:8000/api/', // adjust if needed
});

export const fetchCars = (params) => API.get('cars/', { params });
export const fetchCarDetail = (id) => API.get(`cars/${id}/`);
export const createClientRequest = (data) => API.post('clientrequests/', data);

import axios from 'axios';

// Base URL of the Express backend
const API = axios.create({
  baseURL: 'http://localhost:5000/api'
});

export default API;

import axios from "axios"

const API = "http://127.0.0.1:8000/api";

export const getTopStocks = () => {
  return axios.get(`${API}/stocks/top10`);
};

export const getHistory = (ticker) => {
  return axios.get(`${API}/stocks/${ticker}/history`);
};

export const analyzeStock = (ticker) => {
  return axios.post(`${API}/stocks/${ticker}/analyze`);
};
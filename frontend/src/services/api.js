import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5057/api",
});

export default api;

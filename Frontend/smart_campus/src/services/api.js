import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:8989/api"  // ✅ correct port
});

export default API;
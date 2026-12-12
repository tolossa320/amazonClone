import axios from "axios";
const axiosInstance = axios.create({
  //baseURL: "http://127.0.0.1:5001/clone-b0634/us-central1/api",
  baseURL: "https://amazon-api-h8f8.onrender.com/",
});
export { axiosInstance };

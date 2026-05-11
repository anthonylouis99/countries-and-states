import axios from "axios";

export const api = axios.create({
  baseURL: "https://api.payfonte.com/payfusion/public/v1",
});
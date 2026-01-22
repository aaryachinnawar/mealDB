import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8080/api",
  timeout: 5000,
});

export async function fetchRecipe() {
  const response = await api.get("/recipe");
  return response.data;
}

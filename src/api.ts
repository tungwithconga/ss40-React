import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:3001"
});

export const getCategories = (params?: any) => API.get("/categories", { params });
export const addCategory = (data: any) => API.post("/categories", data);
export const updateCategory = (id: number, data: any) => API.put(`/categories/${id}`, data);
export const deleteCategory = (id: number) => API.delete(`/categories/${id}`);

export const getProducts = (params?: any) => API.get("/products", { params });
export const addProduct = (data: any) => API.post("/products", data);
export const updateProduct = (id: number, data: any) => API.put(`/products/${id}`, data);
export const deleteProduct = (id: number) => API.delete(`/products/${id}`);

import { api } from "./api";

export const getGenerations = () => api.get("/generation");

export const getGenerationById = (id) => api.get(`/generation/${id}`);

export const deleteGeneration = (id) => api.delete(`/generation/${id}`);

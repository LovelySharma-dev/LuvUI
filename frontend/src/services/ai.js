import { api } from "./api";

export const generateComponent = (payload) => api.post("/ai/generate", payload);

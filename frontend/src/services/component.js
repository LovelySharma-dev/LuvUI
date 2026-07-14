import { api } from "./api";

export const getComponents = (params = {}) =>
  api.get("/component", {
    params,
  });

export const getComponentBySlug = (slug) => api.get(`/component/${slug}`);

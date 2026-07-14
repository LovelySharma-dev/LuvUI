import { api } from "./api";

export const getPaymentHistory = () => api.get("/payment/history");

export const createOrder = (planId) =>
  api.post("/payment/create-order", { planId });

export const verifyPayment = (data) => api.post("/payment/verify", data);

import axios from "axios";
import { API_URL } from "../constants";

const API = axios.create({
  baseURL: API_URL,
});

export const fetchSubscriptions = (email: string) =>
  API.get(`/subscriptions/${email}`);
export const fetchSubscription = (email: string, id: string) =>
  API.get(`/subscriptions/${email}/${id}`);
export const createSubscription = (email: string, data: any) =>
  API.post(`/subscriptions/${email}`, data);
export const updateSubscription = (email: string, id: string, data: any) =>
  API.put(`/subscriptions/${email}/${id}`, data);
export const deleteSubscription = (email: string, id: string) =>
  API.delete(`/subscriptions/${email}/${id}`);
export const fetchEmails = (email: string) => API.get(`/emails/${email}`);
export const unsubscribe = (id: string) => API.delete(`/subscriptions/${id}`);

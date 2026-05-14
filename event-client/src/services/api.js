import axios from "axios";

// ✅ SINGLE SOURCE OF TRUTH
const BASE = "http://localhost:5000";

// ================= AUTH =================
export const signup = (data) =>
  axios.post(`${BASE}/signup`, data);

export const login = (data) =>
  axios.post(`${BASE}/login`, data);

// ================= EVENTS =================
export const getEvents = () =>
  axios.get(`${BASE}/api/events`);

export const createEvent = (data) =>
  axios.post(`${BASE}/api/events`, data);

export const deleteEvent = (id) =>
  axios.delete(`${BASE}/api/events/${id}`);

// ================= BOOKINGS =================
export const createBooking = (data) =>
  axios.post(`${BASE}/api/bookings`, data);

export const getBookings = () => {
  const user = JSON.parse(localStorage.getItem("user"));

  return axios.get(
    `${BASE}/api/bookings?email=${user?.email}&role=${user?.role}`
  );
};

export const deleteBooking = (id) =>
  axios.delete(`${BASE}/api/bookings/${id}`);
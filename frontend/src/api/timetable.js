// frontend/src/api/timetable.js
const BASE_URL = (window.__API_BASE__ || 'http://localhost:5000') + '/api';

function authHeaders() {
  const token = localStorage.getItem('token');
  return token ? { Authorization: 'Bearer ' + token } : {};
}

export async function createSchedule(data) {
  const res = await fetch(`${BASE_URL}/timetable/create`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...authHeaders() },
    body: JSON.stringify(data)
  });
  return res.json();
}

export async function getSchedules() {
  const res = await fetch(`${BASE_URL}/timetable/all`, {
    headers: { ...authHeaders() }
  });
  return res.json();
}

export async function updateSchedule(id, data) {
  const res = await fetch(`${BASE_URL}/timetable/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json', ...authHeaders() },
    body: JSON.stringify(data)
  });
  return res.json();
}

export async function deleteSchedule(id) {
  const res = await fetch(`${BASE_URL}/timetable/${id}`, {
    method: 'DELETE',
    headers: { ...authHeaders() }
  });
  return res.json();
}

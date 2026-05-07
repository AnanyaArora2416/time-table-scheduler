// src/api/assignment.js

import { API_BASE_URL } from "./config.js";

// ======================
// GET ALL ASSIGNMENTS
// ======================
export async function listAssignments() {
  try {
    const token = localStorage.getItem("token");

    const res = await fetch(`${API_BASE_URL}/assignment/list`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });

    return await res.json();
  } catch (err) {
    console.error("listAssignments error:", err);
    return [];
  }
}

// ======================
// TEACHER CREATE
// ======================
export async function createAssignment(formData) {
  try {
    const token = localStorage.getItem("token");

    const res = await fetch(`${API_BASE_URL}/assignment/create`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`
      },
      body: formData
    });

    return await res.json();
  } catch (err) {
    console.error("createAssignment error:", err);
    return { message: "Error" };
  }
}

// ======================
// STUDENT SUBMIT PDF
// ======================
export async function submitAssignment(id, formData) {
  try {
    const token = localStorage.getItem("token");

    const res = await fetch(`${API_BASE_URL}/assignment/submit/${id}`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`
      },
      body: formData
    });

    return await res.json();
  } catch (err) {
    console.error("submitAssignment error:", err);
    return { message: "Error" };
  }
}

// ======================
// DELETE ASSIGNMENT 
// ======================
export async function deleteAssignment(id) {
  try {
    const token = localStorage.getItem("token");

    const res = await fetch(`${API_BASE_URL}/assignment/delete/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`
      }
    });

    return await res.json();
  } catch (err) {
    console.error("deleteAssignment error:", err);
    return { message: "Error" };
  }
}

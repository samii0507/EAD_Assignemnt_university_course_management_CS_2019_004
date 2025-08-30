// src/api.ts
import axios from "axios";
import type { User } from "./types";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:8080/api",
  withCredentials: false
});

/* -------- auth -------- */
export async function login(email: string, password: string): Promise<User> {
  const { data } = await api.post<User>("/auth/login", { email, password });
  return data;
}
export async function registerUser(email: string, username: string, password: string): Promise<User> {
  const { data } = await api.post<User>("/auth/register", { email, username, password });
  return data;
}

/* -------- courses -------- */
export type Course = { id: number; code: string; title: string; description?: string; credits?: number; instructorId?: number; };
export async function listCourses(q?: string) {
  const { data } = await api.get<Course[]>("/courses", { params: q ? { q } : {} });
  return data;
}
export async function createCourse(body: { code: string; title: string; description?: string; credits?: number; instructorId: number; }) {
  const { data } = await api.post<Course>("/courses", body);
  return data;
}
export async function updateCourse(id: number, body: { code: string; title: string; description?: string; credits?: number; instructorId: number; }) {
  const { data } = await api.put<Course>(`/courses/${id}`, body);
  return data;
}
export async function deleteCourse(id: number) {
  await api.delete(`/courses/${id}`);
}

/* -------- instructors -------- */
export type Instructor = { id: number; name: string; email: string; phone?: string; };
export async function listInstructors() {
  const { data } = await api.get<Instructor[]>("/instructors");
  return data;
}
export async function createInstructor(body: { name: string; email: string; phone?: string; }) {
  const { data } = await api.post<Instructor>("/instructors", body);
  return data;
}
export async function updateInstructor(id: number, body: { name: string; email: string; phone?: string; }) {
  const { data } = await api.put<Instructor>(`/instructors/${id}`, body);
  return data;
}
export async function deleteInstructor(id: number) {
  await api.delete(`/instructors/${id}`);
}

/* -------- enrollments -------- */
export type Enrollment = {
  id: number;
  studentId: number;
  studentUsername?: string;
  courseId: number;
  courseCode?: string;
  courseTitle?: string;
};
export async function enroll(studentId: number, courseId: number) {
  const { data } = await api.post<{ id: number } & Enrollment>("/enrollments/enroll", { studentId, courseId });
  return data;
}
export async function drop(studentId: number, courseId: number) {
  await api.post("/enrollments/drop", { studentId, courseId });
}
export async function enrollmentsByStudent(studentId: number) {
  const { data } = await api.get<Enrollment[]>(`/enrollments/by-student/${studentId}`);
  return data;
}

export async function enrollmentsByCourse(courseId: number) {
  const { data } = await api.get<Enrollment[]>(`/enrollments/by-course/${courseId}`);
  return data;
}

/* -------- results -------- */
export type Result = {
  id: number;
  enrollmentId: number;
  studentId: number;
  studentUsername?: string;
  courseId: number;
  courseCode?: string;
  courseTitle?: string;
  marks?: number;      // number | undefined
  grade?: string | null;
};
export async function resultsByStudent(studentId: number) {
  const { data } = await api.get<Result[]>(`/results/by-student/${studentId}`);
  return data;
}
export async function resultsByCourse(courseId: number) {
  const { data } = await api.get<Result[]>(`/results/by-course/${courseId}`);
  return data;
}
export async function upsertResult(enrollmentId: number, marks?: number, grade?: string) {
  const { data } = await api.post<Result>("/results/upsert", { enrollmentId, marks, grade });
  return data;
}

export default api;

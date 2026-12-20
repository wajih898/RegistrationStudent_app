// All calls to the FastAPI backend live in one file.
const API = import.meta.env.VITE_API_URL || "http://localhost:8000";

async function request(path, options = {}) {
  const res = await fetch(`${API}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    // 422 errors come as a list from Pydantic; others as a plain message
    const detail = Array.isArray(body.detail)
      ? body.detail.map((e) => `${e.loc.at(-1)}: ${e.msg.replace("Value error, ", "")}`).join(", ")
      : body.detail;
    throw new Error(detail || `Request failed (${res.status})`);
  }
  return res.status === 204 ? null : res.json();
}

export const getStudents = () => request("/api/students");
export const createStudent = (data) =>
  request("/api/students", { method: "POST", body: JSON.stringify(data) });
export const updateStudent = (id, data) =>
  request(`/api/students/${id}`, { method: "PUT", body: JSON.stringify(data) });
export const deleteStudent = (id) =>
  request(`/api/students/${id}`, { method: "DELETE" });

import { useEffect, useState } from "react";
import { createStudent, deleteStudent, getStudents, updateStudent } from "./api";
import "./App.css";

const EMPTY = { name: "", email: "", phone: "", course: "" };
const COURSES = ["Python & GenAI", "Web Development", "Graphic Design", "Data Science"];

export default function App() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState(EMPTY);
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState(null); // { type: "ok" | "error", text }
  const [saving, setSaving] = useState(false);

  // 1. Load the list once when the page opens
  useEffect(() => {
    getStudents()
      .then(setStudents)
      .catch(() => setMessage({ type: "error", text: "Cannot reach the API on port 8000. Is uvicorn running?" }));
  }, []);

  // 2. Keep the form in state as the user types
  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  // 3. Save: POST for new, PUT for edit
  async function handleSubmit(e) {
    e.preventDefault();
    setSaving(true);
    setMessage(null);
    try {
      if (editingId) {
        const updated = await updateStudent(editingId, form);
        setStudents(students.map((s) => (s.id === editingId ? updated : s)));
        setMessage({ type: "ok", text: "Student updated." });
      } else {
        const created = await createStudent(form);
        setStudents([created, ...students]);
        setMessage({ type: "ok", text: "Student saved to the database." });
      }
      setForm(EMPTY);
      setEditingId(null);
    } catch (err) {
      setMessage({ type: "error", text: err.message });
    } finally {
      setSaving(false);
    }
  }

  function startEdit(student) {
    setEditingId(student.id);
    setForm({ name: student.name, email: student.email, phone: student.phone, course: student.course });
    setMessage(null);
  }

  function cancelEdit() {
    setEditingId(null);
    setForm(EMPTY);
  }

  // 4. Delete after confirmation
  async function handleDelete(id) {
    if (!window.confirm("Delete this student?")) return;
    try {
      await deleteStudent(id);
      setStudents(students.filter((s) => s.id !== id));
    } catch (err) {
      setMessage({ type: "error", text: err.message });
    }
  }

  return (
    <div className="page">
      <h1>Student Registration</h1>

      <form className="card" onSubmit={handleSubmit}>
        <h2>{editingId ? "Edit student" : "Add a student"}</h2>
        <div className="grid">
          <label>Full name
            <input name="name" value={form.name} onChange={handleChange} required minLength={2} />
          </label>
          <label>Email
            <input name="email" type="email" value={form.email} onChange={handleChange} required />
          </label>
          <label>Phone
            <input name="phone" value={form.phone} onChange={handleChange} required placeholder="0300-1234567" />
          </label>
          <label>Course
            <select name="course" value={form.course} onChange={handleChange} required>
              <option value="">Choose a course</option>
              {COURSES.map((c) => <option key={c}>{c}</option>)}
            </select>
          </label>
        </div>
        <div className="actions">
          <button type="submit" disabled={saving}>{saving ? "Saving..." : editingId ? "Update" : "Save"}</button>
          {editingId && <button type="button" className="secondary" onClick={cancelEdit}>Cancel</button>}
        </div>
        {message && <p className={`msg ${message.type}`}>{message.text}</p>}
      </form>

      <div className="card">
        <h2>Registered students ({students.length})</h2>
        {students.length === 0 ? (
          <p className="empty">No students yet. Add one above.</p>
        ) : (
          <table>
            <thead>
              <tr><th>ID</th><th>Name</th><th>Email</th><th>Phone</th><th>Course</th><th></th></tr>
            </thead>
            <tbody>
              {students.map((s) => (
                <tr key={s.id}>
                  <td>{s.id}</td><td>{s.name}</td><td>{s.email}</td><td>{s.phone}</td><td>{s.course}</td>
                  <td>
                    <div className="row-actions">
                      <button className="secondary" onClick={() => startEdit(s)}>Edit</button>
                      <button className="danger" onClick={() => handleDelete(s.id)}>Delete</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

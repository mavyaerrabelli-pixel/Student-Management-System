
import { useEffect, useState } from "react";
import "./App.css";

const API = "http://localhost:8080";

const emptyForm = {
  sname: "",
  fee: "",
  city: "",
};

function App() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [searchId, setSearchId] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // GET: Fetch all students
  async function loadStudents() {
    setLoading(true);
    setError("");

    try {
      const response = await fetch(`${API}/getStudentList`);

      if (!response.ok) {
        throw new Error("Unable to fetch students.");
      }

      const data = await response.json();
      setStudents(data);
    } catch (err) {
      setError(
        "Could not connect to Spring Boot. Check whether it is running."
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadStudents();
  }, []);

  function handleChange(e) {
    const { name, value } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  // POST: Create or PUT: Update a student
  async function handleSubmit(e) {
    e.preventDefault();
    setMessage("");
    setError("");

    const student = {
      sname: form.sname.trim(),
      fee: Number(form.fee),
      city: form.city.trim(),
    };

    if (
      !student.sname ||
      form.fee.trim() === "" ||
      !Number.isFinite(student.fee) ||
      student.fee < 0 ||
      !student.city
    ) {
      setError("Enter a valid name, non-negative fee, and city.");
      return;
    }

    const isEditing = editingId !== null;
    const url = isEditing
      ? `${API}/updateStudent/${editingId}`
      : `${API}/createStudent`;

    try {
      const response = await fetch(url, {
        method: isEditing ? "PUT" : "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(student),
      });

      if (!response.ok) {
        throw new Error("Save operation failed.");
      }

      setMessage(
        isEditing
          ? "Student updated successfully!"
          : "Student added successfully!"
      );

      resetForm();
      await loadStudents();
    } catch (err) {
      setError(err.message || "Unable to save student.");
    }
  }

  // GET: Find a student by ID
  async function searchStudent(e) {
    e.preventDefault();
    setMessage("");
    setError("");

    const id = searchId.trim();

    if (!/^[1-9]\d*$/.test(id)) {
      setError("Enter a valid student ID.");
      return;
    }

    try {
      const response = await fetch(`${API}/getStudent/${id}`);

      if (!response.ok) {
        throw new Error("Student not found.");
      }

      const student = await response.json();

      setStudents([student]);
      setMessage(`Student with ID ${id} found.`);
    } catch (err) {
      setError(err.message || "Unable to find student.");
    }
  }

  // Load selected student into the form for editing
  function startEdit(student) {
    setEditingId(student.stid);
    setForm({
      sname: student.sname ?? "",
      fee: String(student.fee ?? ""),
      city: student.city ?? "",
    });
    setMessage("");
    setError("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // DELETE: Delete a student
  async function deleteStudent(id) {
    const confirmed = window.confirm(
      `Are you sure you want to delete student ${id}?`
    );

    if (!confirmed) return;

    setMessage("");
    setError("");

    try {
      const response = await fetch(`${API}/deleteStudent/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Unable to delete student.");
      }

      const result = await response.text();
      setMessage(result || "Student deleted successfully.");

      if (editingId === id) resetForm();

      await loadStudents();
    } catch (err) {
      setError(err.message || "Unable to delete student.");
    }
  }

  function resetForm() {
    setForm(emptyForm);
    setEditingId(null);
  }

  async function showAllStudents() {
    setSearchId("");
    setMessage("");
    setError("");
    await loadStudents();
  }

  return (
    <div className="app">
      <header className="topbar">
        <div className="brand">
          <div className="brand-icon">SP</div>
          <div>
            <h2>Student Portal</h2>
            <p>Student Management System</p>
          </div>
        </div>

        <span className="status">
          <span className="status-dot"></span>
          Spring Boot API
        </span>
      </header>

      <main className="container">
        <section className="welcome">
          <div>
            <p className="eyebrow">DASHBOARD</p>
            <h1>Student Management</h1>
            <p className="subtitle">
              Add, view, search, update and manage student records.
            </p>
          </div>

          <div className="student-count">
            <span>Total displayed</span>
            <strong>{students.length}</strong>
            <small>Student records</small>
          </div>
        </section>

        {message && (
          <div className="alert success" role="status">
            {message}
          </div>
        )}

        {error && (
          <div className="alert error" role="alert">
            {error}
          </div>
        )}

        <section className="panel form-panel">
          <div className="panel-heading">
            <div>
              <h2>{editingId !== null ? "Update Student" : "Add New Student"}</h2>
              <p>
                {editingId !== null
                  ? `Editing student ID ${editingId}`
                  : "Enter the student's details below."}
              </p>
            </div>
            <span className="heading-icon">✎</span>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="form-grid">
              <div className="field">
                <label htmlFor="sname">Student Name</label>
                <input
                  id="sname"
                  name="sname"
                  value={form.sname}
                  onChange={handleChange}
                  placeholder="Enter full name"
                  required
                />
              </div>

              <div className="field">
                <label htmlFor="fee">Fee (₹)</label>
                <input
                  id="fee"
                  name="fee"
                  type="number"
                  min="0"
                  step="0.01"
                  value={form.fee}
                  onChange={handleChange}
                  placeholder="Enter fee amount"
                  required
                />
              </div>

              <div className="field">
                <label htmlFor="city">City</label>
                <input
                  id="city"
                  name="city"
                  value={form.city}
                  onChange={handleChange}
                  placeholder="Enter city"
                  required
                />
              </div>
            </div>

            <div className="form-actions">
              <button className="btn primary" type="submit">
                {editingId !== null ? "Save Changes" : "+ Add Student"}
              </button>

              {editingId !== null && (
                <button
                  className="btn secondary"
                  type="button"
                  onClick={resetForm}
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </section>

        <section className="panel records-panel">
          <div className="panel-heading records-heading">
            <div>
              <h2>Student Records</h2>
              <p>View and manage your student information.</p>
            </div>
            <button
              className="btn secondary"
              onClick={showAllStudents}
              type="button"
            >
              ↻ Refresh All
            </button>
          </div>

          <form className="search-bar" onSubmit={searchStudent}>
            <div className="search-input">
              <label htmlFor="searchId">Search by Student ID</label>
              <input
                id="searchId"
                type="number"
                min="1"
                value={searchId}
                onChange={(e) => setSearchId(e.target.value)}
                placeholder="Enter student ID"
              />
            </div>

            <button className="btn primary" type="submit">
              Search
            </button>

            <button
              className="btn secondary"
              type="button"
              onClick={showAllStudents}
            >
              Show All
            </button>
          </form>

          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Student Name</th>
                  <th>Fee</th>
                  <th>City</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan="5" className="empty">
                      Loading students...
                    </td>
                  </tr>
                ) : students.length === 0 ? (
                  <tr>
                    <td colSpan="5" className="empty">
                      No student records to display.
                    </td>
                  </tr>
                ) : (
                  students.map((student) => (
                    <tr key={student.stid}>
                      <td>
                        <span className="id-badge">{student.stid}</span>
                      </td>
                      <td className="name-cell">{student.sname}</td>
                      <td>
                        ₹{Number(student.fee ?? 0).toLocaleString("en-IN")}
                      </td>
                      <td>{student.city}</td>
                      <td>
                        <div className="row-actions">
                          <button
                            className="btn edit"
                            type="button"
                            onClick={() => startEdit(student)}
                          >
                            Edit
                          </button>
                          <button
                            className="btn delete"
                            type="button"
                            onClick={() => deleteStudent(student.stid)}
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>

        <footer>
          Student Portal · React + Spring Boot + MySQL
        </footer>
      </main>
    </div>
  );
}

export default App;

import React, { useEffect, useState } from "react";

function App() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({ id: "", name: "", age: "" });

  const API_URL = "/api";

  const fetchStudents = async () => {
    const res = await fetch(`${API_URL}/students`);
    const data = await res.json();
    setStudents(data);
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    await fetch(`${API_URL}/students`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        id: Number(form.id),
        name: form.name,
        age: Number(form.age),
      }),
    });

    setForm({ id: "", name: "", age: "" });
    fetchStudents();
  };

  const deleteStudent = async (id) => {
    await fetch(`${API_URL}/students/${id}`, {
      method: "DELETE",
    });
    fetchStudents();
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>🎓 Student Manager System 1</h1>

      {/* FORM CARD */}
      <div style={styles.card}>
        <h2>Add Student</h2>
        <form onSubmit={handleSubmit} style={styles.form}>
          <input
            placeholder="ID"
            value={form.id}
            onChange={(e) => setForm({ ...form, id: e.target.value })}
            style={styles.input}
          />
          <input
            placeholder="Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            style={styles.input}
          />
          <input
            placeholder="Age"
            value={form.age}
            onChange={(e) => setForm({ ...form, age: e.target.value })}
            style={styles.input}
          />
          <button type="submit" style={styles.button}>
            Add Student
          </button>
        </form>
      </div>

      {/* STUDENT LIST */}
      <div style={styles.card}>
        <h2>Student List</h2>
        {students.length === 0 ? (
          <p>No students found</p>
        ) : (
          students.map((s, index) => (
            <div key={index} style={styles.studentRow}>
              <div>
                <strong>{s.name}</strong> <br />
                ID: {s.id} | Age: {s.age}
              </div>
              <button
                style={styles.deleteBtn}
                onClick={() => deleteStudent(s.id)}
              >
                Delete
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "600px",
    margin: "50px auto",
    fontFamily: "Arial",
  },
  title: {
    textAlign: "center",
  },
  card: {
    background: "#f9f9f9",
    padding: "20px",
    marginBottom: "20px",
    borderRadius: "10px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },
  input: {
    padding: "10px",
    borderRadius: "5px",
    border: "1px solid #ccc",
  },
  button: {
    padding: "10px",
    background: "#4CAF50",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
  studentRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    background: "white",
    padding: "10px",
    borderRadius: "5px",
    marginBottom: "10px",
  },
  deleteBtn: {
    background: "#ff4d4d",
    color: "white",
    border: "none",
    padding: "8px",
    borderRadius: "5px",
    cursor: "pointer",
  },
};

export default App;
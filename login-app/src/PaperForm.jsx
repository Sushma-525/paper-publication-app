import React, { useState, useEffect } from "react";
import axios from "axios";

export default function PaperForm() {
  const [papers, setPapers] = useState([]);
  const [formData, setFormData] = useState({
    id: "",
    title: "",
    authors: "",
    journal: "",
    year: "",
    volume: "",
    pages: "",
  });
  const [editing, setEditing] = useState(false);
  const [errors, setErrors] = useState({ title: "", year: "" });

  // 🔹 Load papers on start
  useEffect(() => {
    fetchPapers();
  }, []);

  const fetchPapers = async () => {
    const res = await axios.get("http://localhost:8080/api/papers");
    setPapers(res.data);
  };

  // 🔹 Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    // validation
    if (name === "title") {
      const regex = /^[A-Za-z\s]+$/;
      if (!regex.test(value) && value !== "")
        setErrors((prev) => ({
          ...prev,
          title: "Title must contain letters only",
        }));
      else setErrors((prev) => ({ ...prev, title: "" }));
    }

    if (name === "year") {
      const regex = /^[0-9]{0,4}$/;
      if (!regex.test(value) && value !== "")
        setErrors((prev) => ({
          ...prev,
          year: "Year must be a number (e.g. 2024)",
        }));
      else setErrors((prev) => ({ ...prev, year: "" }));
    }
  };

  // 🔹 Add or Update
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (errors.title || errors.year) return;

    try {
      if (editing) {
        await axios.put(
          `http://localhost:8080/api/papers/${formData.id}`,
          formData
        );
      } else {
        await axios.post("http://localhost:8080/api/papers", formData);
      }

      setFormData({
        id: "",
        title: "",
        authors: "",
        journal: "",
        year: "",
        volume: "",
        pages: "",
      });
      setEditing(false);
      fetchPapers();
    } catch (error) {
      console.error("Error saving paper:", error);
    }
  };

  // 🔹 Delete
  const handleDelete = async (id) => {
    await axios.delete(`http://localhost:8080/api/papers/${id}`);
    fetchPapers();
  };
  // eslint-disable-next-line no-unused-vars
  const handleAddPaper = () => {
  if (!formData.title || !formData.authors || !formData.journal || !formData.year) {
    alert("Please fill all required fields");
    return;
  }

  const newPaper = {
    id: papers.length + 1,
    ...formData
  };

  setPapers([...papers, newPaper]);

  // clear form
  setFormData({
    title: "",
    authors: "",
    journal: "",
    year: "",
    volume: "",
    pages: ""
  });
};


  // 🔹 Edit
  const handleEdit = (paper) => {
    setFormData(paper);
    setEditing(true);
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h2>📚 Paper Publications</h2>

      <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(6, 1fr)",
            gap: "10px",
          }}
        >
          <div>
            <label>Title</label>
            <input
              name="title"
              value={formData.title}
              onChange={handleChange}
              style={{
                width: "100%",
                borderColor: errors.title ? "red" : "#ccc",
              }}
              required
            />
            {errors.title && (
              <div style={{ color: "red", fontSize: "12px" }}>
                {errors.title}
              </div>
            )}
          </div>

          <div>
            <label>Authors</label>
            <input
              name="authors"
              value={formData.authors}
              onChange={handleChange}
              required
            />
          </div>

          <div>
            <label>Journal</label>
            <input
              name="journal"
              value={formData.journal}
              onChange={handleChange}
              required
            />
          </div>

          <div>
            <label>Year</label>
            <input
              name="year"
              value={formData.year}
              onChange={handleChange}
              style={{
                width: "100%",
                borderColor: errors.year ? "red" : "#ccc",
              }}
              required
            />
            {errors.year && (
              <div style={{ color: "red", fontSize: "12px" }}>{errors.year}</div>
            )}
          </div>

          <div>
            <label>Volume</label>
            <input
              name="volume"
              value={formData.volume}
              onChange={handleChange}
            />
          </div>

          <div>
            <label>Pages</label>
            <input name="pages" value={formData.pages} onChange={handleChange} />
          </div>
        </div>

        <button
          type="submit"
          style={{
            marginTop: "10px",
            padding: "6px 12px",
            backgroundColor: editing ? "orange" : "green",
            color: "white",
            border: "none",
            cursor: "pointer",
          }}
        >
          {editing ? "Update Paper" : "Add Paper"}
        </button>
      </form>

      <table
        border="1"
        cellPadding="6"
        style={{ borderCollapse: "collapse", width: "100%" }}
      >
        <thead style={{ background: "#f5f5f5" }}>
          <tr>
            <th>ID</th>
            <th>Title</th>
            <th>Authors</th>
            <th>Journal</th>
            <th>Year</th>
            <th>Volume</th>
            <th>Pages</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {papers.map((paper) => (
            <tr key={paper.id}>
              <td>{paper.id}</td>
              <td>{paper.title}</td>
              <td>{paper.authors}</td>
              <td>{paper.journal}</td>
              <td>{paper.year}</td>
              <td>{paper.volume}</td>
              <td>{paper.pages}</td>
              <td>
                <button
                  onClick={() => handleEdit(paper)}
                  style={{
                    background: "blue",
                    color: "white",
                    border: "none",
                    marginRight: "5px",
                    cursor: "pointer",
                  }}
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(paper.id)}
                  style={{
                    background: "red",
                    color: "white",
                    border: "none",
                    cursor: "pointer",
                  }}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
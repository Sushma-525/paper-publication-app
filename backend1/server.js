const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const oracledb = require("oracledb");

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Oracle DB config
const dbConfig = {
  user: "system",        // 🔹 replace with your Oracle username
  password: "Sushma@05",    // 🔹 replace with your Oracle password
  connectString: "localhost:1521/XEPDB1"
  // 🔹 replace if different
};

// API route to insert data
app.post("/add-paper", async (req, res) => {
  const {
    title,
    author,
    date_of_publish,
    co_authors,
    ipr,
    registration,
    seminar,
    journal
  } = req.body;

  let connection;
  try {
    connection = await oracledb.getConnection(dbConfig);

    const sql = `
      INSERT INTO paper_publications
      (title, author, date_of_publish, co_authors, ipr, registration, seminar, journal)
      VALUES (:title, :author, TO_DATE(:date_of_publish, 'YYYY-MM-DD'), :co_authors, :ipr, :registration, :seminar, :journal)
    `;

    await connection.execute(sql, {
      title,
      author,
      date_of_publish,
      co_authors,
      ipr,
      registration,
      seminar,
      journal
    }, { autoCommit: true });

    res.status(200).json({ message: "Paper added successfully!" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to add paper" });
  } finally {
    if (connection) {
      try {
        await connection.close();
      } catch (err) {
        console.error(err);
      }
    }
  }
});

const PORT = 5000;
app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));

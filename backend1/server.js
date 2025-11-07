app.post("/add-paper", async (req, res) => {
  const { title, authors, journal, year, volume, pages } = req.body;

  let connection;
  try {
    connection = await oracledb.getConnection(dbConfig);

    const sql = `
      INSERT INTO paper_publications12
      (title, authors, journal, year, volume, pages)
      VALUES (:title, :authors, :journal, :year, :volume, :pages)
    `;

    await connection.execute(sql, { title, authors, journal, year, volume, pages }, { autoCommit: true });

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

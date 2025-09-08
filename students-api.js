const express = require("express");
const sqlite3 = require("sqlite3").verbose();
const app = express();
const PORT = 8000; // Cambiado a 8000

app.use(express.json());

// Conectar a SQLite (base en archivo local)
const db = new sqlite3.Database("./mydb.sqlite");

// Crear tabla si no existe
db.run(`
  CREATE TABLE IF NOT EXISTS students (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    firstname TEXT,
    lastname TEXT,
    gender TEXT,
    age INTEGER
  )
`);

// Rutas
app.get("/students", (req, res) => {
  db.all("SELECT * FROM students", [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

app.post("/students", (req, res) => {
  const { firstname, lastname, gender, age } = req.body;
  db.run(
    "INSERT INTO students (firstname, lastname, gender, age) VALUES (?, ?, ?, ?)",
    [firstname, lastname, gender, age],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ id: this.lastID, firstname, lastname, gender, age });
    }
  );
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en el puerto ${PORT}`);
});

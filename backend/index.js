require("dotenv").config();

const pool = require("./db");
const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("LibBook API");
});

app.get("/health", (req, res) => {
  res.json({
    status: "ok",
    version: "1.0.0",
  });
});



app.get("/test-db", async (req, res) => {
  try {
    const result = await pool.query("SELECT NOW()");
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({
      error: error.message
    });
  }
});

app.get("/api/books", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT * FROM books ORDER BY id"
    );
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({
      error: error.message
    });
  }
});

app.get("/api/books/:id", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT * FROM books WHERE id = $1",
      [req.params.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        message: "Book not found"
      });
    }

    res.json(result.rows[0]);

  } catch (error) {
    res.status(500).json({
      error: error.message
    });
  }
});

app.post("/api/books", async (req, res) => {
  try {
    const {
      isbn,
      title,
      author,
      category,
      year,
      status
    } = req.body;

    const result = await pool.query(
      `INSERT INTO books 
      (isbn,title,author,category,year,status)
      VALUES($1,$2,$3,$4,$5,$6)
      RETURNING *`,
      [
        isbn,
        title,
        author,
        category,
        year,
        status
      ]
    );

    res.status(201).json(result.rows[0]);

  } catch (error) {
    res.status(500).json({
      error: error.message
    });
  }
});

app.put("/api/books/:id", async (req, res) => {
  try {
    const {
      isbn,
      title,
      author,
      category,
      year,
      status
    } = req.body;

    const result = await pool.query(
      `UPDATE books
       SET isbn=$1,
           title=$2,
           author=$3,
           category=$4,
           year=$5,
           status=$6
       WHERE id=$7
       RETURNING *`,
      [
        isbn,
        title,
        author,
        category,
        year,
        status,
        req.params.id
      ]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        message: "Book not found"
      });
    }

    res.json(result.rows[0]);

  } catch (error) {
    res.status(500).json({
      error: error.message
    });
  }
});

app.delete("/api/books/:id", async (req, res) => {
  try {
    const result = await pool.query(
      "DELETE FROM books WHERE id=$1 RETURNING *",
      [req.params.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        message: "Book not found"
      });
    }

    res.json({
      message: "Deleted successfully"
    });

  } catch (error) {
    res.status(500).json({
      error: error.message
    });
  }
});


const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
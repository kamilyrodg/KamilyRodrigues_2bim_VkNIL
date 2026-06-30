require("dotenv").config();

const express = require("express");
const { Pool } = require("pg");

const app = express();

console.log(process.env.DB_HOST);
console.log(process.env.DB_PORT);
console.log(process.env.DB_NAME);
console.log(process.env.DB_USER);
console.log(process.env.DB_PASSWORD);

const pool = new Pool({
    user: process.env.DB_USER,
    host: process.env.DB_HOST,
    database: process.env.DB_NAME,
    password: process.env.DB_PASSWORD,
    port: process.env.DB_PORT
});

const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static("public"));

app.get("/", (req, res) => {
    res.send("FUNCIONOU");
});

app.get("/vitrolas", async (req, res) => {
    try {
        const result = await pool.query("SELECT * FROM vitrolas");
        res.json(result.rows);
    } catch (err) {
        console.error("ERRO VITROLAS:", err);
        res.status(500).json({ erro: err.message });
    }
});

app.get("/vinis", async (req, res) => {
    try {
        const { genero } = req.query;

        let query = "SELECT * FROM vinis";
        let values = [];

        if (genero) {
            query += " WHERE genero_id = $1";
            values.push(genero);
        }

        const result = await pool.query(query, values);
        res.json(result.rows);
    } catch (err) {
        console.error("ERRO VINIS:", err);
        res.status(500).json({ erro: err.message });
    }
});

app.get("/criticos", async (req, res) => {
    try {
        const result = await pool.query("SELECT * FROM criticos");
        res.json(result.rows);
    } catch (err) {
        console.error("ERRO CRITICOS:", err);
        res.status(500).json({ erro: err.message });
    }
});

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});
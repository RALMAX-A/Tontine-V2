const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "db_tontine",
});

db.connect((err) => {
    if (err) throw err;
    console.log("Connecté à MySQL !");
});

app.get("/membres", (req, res) => {
    db.query("SELECT * FROM utilisateurs", (err, results) => {
        if (err) return res.status(500).json(err);
        res.json(results);
    });
});

app.get("/groupes", (req, res) => {
  db.query("SELECT * FROM groupes", (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });

});

app.listen(5000, () => console.log("Serveur lancé sur le port 5000"));

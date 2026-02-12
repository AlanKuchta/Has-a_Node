require("dotenv").config();
const express = require("express");
const { generatePassword } = require("./passwordGenerator");
const { saveVault, loadVault } = require("./database");
const readlineSync = require("readline-sync");
const { v4: uuidv4 } = require("uuid");

const app = express();
app.use(express.json());

let masterPassword = process.env.MASTER_PASSWORD;

if (!masterPassword) {
  masterPassword = readlineSync.question("Podaj hasło główne: ", {
    hideEchoBack: true,
  });
}

let vault = loadVault(masterPassword);
app.post("/add", (req, res) => {
  const { site, username, password } = req.body;

  const newEntry = {
    id: uuidv4(),
    site,
    username,
    password,
  };

  vault.push(newEntry);
  saveVault(vault, masterPassword);

  res.json({ message: "Dodano wpis" });
});
app.get("/get/:site", (req, res) => {
  const site = req.params.site;
  const entry = vault.find((v) => v.site === site);

  if (!entry) return res.status(404).json({ error: "Nie znaleziono" });

  res.json({
    username: entry.username,
    password: entry.password,
  });
});

app.get("/generate", (req, res) => {
  const length = parseInt(req.query.length) || 16;
  res.json({ password: generatePassword(length) });
});

app.listen(3000, () => {
  console.log("Password Manager działa na http://localhost:3000");
});

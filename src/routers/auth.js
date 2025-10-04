const express = require('express');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const db = require('../db/connection');
const router = express.Router();
const secret = process.env.JWT_SECRET || "secretito";

router.post('/register', (req, res) => {
  const { email, password, full_name } = req.body;
  if (!email || !password) return res.status(400).json({ error: "Email y contraseña requeridos" });
  const hash = bcrypt.hashSync(password, 10);
  try {
    const stmt = db.prepare("INSERT INTO users (email, password_hash, full_name) VALUES (?,?,?)");
    const result = stmt.run(email, hash, full_name);
    res.status(201).json({ id: result.lastInsertRowid, email, full_name });
  } catch (err) {
    res.status(400).json({ error: "Usuario ya existe o error en datos" });
  }
});

router.post('/login', (req, res) => {
  const { email, password } = req.body;
  const stmt = db.prepare("SELECT * FROM users WHERE email = ?");
  const user = stmt.get(email);
  if (!user) return res.status(401).json({ error: "Credenciales inválidas" });
  const valid = bcrypt.compareSync(password, user.password_hash);
  if (!valid) return res.status(401).json({ error: "Credenciales inválidas" });
  const token = jwt.sign({ sub: user.id, email: user.email }, secret, { expiresIn: "1h" });
  res.json({ token });
});

module.exports = router;

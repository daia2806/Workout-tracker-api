const express = require('express');
const db = require('../db/connection');
const router = express.Router();

router.get('/', (req, res) => {
  const { category, muscle_group, limit = 10 } = req.query;
  let sql = "SELECT * FROM exercises WHERE 1=1";
  const params = [];
  if (category) { sql += " AND category = ?"; params.push(category); }
  if (muscle_group) { sql += " AND muscle_group = ?"; params.push(muscle_group); }
  sql += " LIMIT ?";
  params.push(limit);
  const rows = db.prepare(sql).all(...params);
  res.json(rows);
});

router.get('/:id', (req, res) => {
  const row = db.prepare("SELECT * FROM exercises WHERE id = ?").get(req.params.id);
  if (!row) return res.status(404).json({ error: "Ejercicio no encontrado" });
  res.json(row);
});

module.exports = router;

const Database = require('better-sqlite3');
const db = new Database('./fitness.sqlite'); // crea archivo .sqlite en la raíz
db.pragma('foreign_keys = ON');
module.exports = db;

const db = require('../db/connection');

const exercises = [
  ['Sentadilla', 'Sentadilla con barra o peso libre', 'fuerza', 'piernas'],
  ['Press de banca', 'Press de pecho con barra', 'fuerza', 'pecho'],
  ['Remo con barra', 'Remo inclinado', 'fuerza', 'espalda']
];

const insert = db.prepare("INSERT INTO exercises (name, description, category, muscle_group) VALUES (?,?,?,?)");

for(const e of exercises){
  insert.run(...e);
}

console.log(" Ejercicios cargados en la base de datos");

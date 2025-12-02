const sqlite3 = require('sqlite3').verbose();
const fs = require('fs');

if (!fs.existsSync('./database')) {
  fs.mkdirSync('./database');
}

if (!fs.existsSync('./public/assets')) {
  fs.mkdirSync('./public/assets', { recursive: true });
}

const db = new sqlite3.Database('./database/fitness.db');

db.serialize(() => {
  // Drop and recreate to ensure 'image' column exists
  db.run("DROP TABLE IF EXISTS exercises");
  
  db.run(`CREATE TABLE exercises (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    muscle_group TEXT NOT NULL,
    description TEXT NOT NULL,
    image TEXT NOT NULL
  )`);

  const exercises = [
    ["Barbell Bench Press", "Chest", "Flat barbell press for chest development.", "bench-press.jpg"],
    ["Dumbbell Bench Press", "Chest", "Dumbbell variation targeting pecs.", "dumbbell-bench.jpg"],
    ["Incline Bench Press", "Upper Chest", "Incline movement for upper chest.", "incline-press.jpg"],
    ["Shoulder Press", "Shoulders", "Overhead press for deltoid strength.", "shoulder-press.jpg"],
    ["Lateral Raises", "Shoulders", "Side delt isolation exercise.", "lateral-raise.jpg"],
    ["Lat Pulldowns", "Back", "Vertical pull for latissimus dorsi.", "lat-pulldown.jpg"],
    ["Barbell Rows", "Back", "Horizontal row for mid-back thickness.", "barbell-row.jpg"],
    ["Dumbbell Curls", "Biceps", "Bicep isolation with dumbbells.", "dumbbell-curl.jpg"],
    ["Barbell Curls", "Biceps", "Classic barbell curl for bicep growth.", "barbell-curl.jpg"],
    ["Tricep Pushdowns", "Triceps", "Cable exercise for tricep development.", "tricep-pushdown.jpg"],
    ["Skull Crushers", "Triceps", "Lying tricep extension with barbell.", "skull-crusher.jpg"],
    ["Tricep dips", "Triceps", "Bodyweight exercise for triceps.", "tricep-dip.jpg"],
    ["Barbell squats", "Legs", "Compound movement for overall leg strength.", "barbell-squat.jpg"],
    ["Leg press", "Legs", "Machine exercise targeting quads and glutes.", "leg-press.jpg"],
    ["Lunges", "Legs", "Unilateral leg exercise for balance and strength.", "lunge.jpg"],
    ["Conventional Deadlifts", "Legs", "Full-body compound lift focusing on posterior chain.", "conventional-deadlift.jpg"],
    ["Romanian Deadlifts", "Hamstrings", "Hamstring-focused deadlift variation.", "romanian-deadlift.jpg"],
    ["Plank", "Core", "Isometric core strengthening exercise.", "plank.jpg"],
    ["Russian Twists", "Core", "Rotational core exercise for obliques.", "russian-twist.jpg"],
    ["Hanging Leg Raises", "Core", "Abdominal exercise targeting lower abs.", "hanging-leg-raise.jpg"],
    ["Hammer Curls", "Biceps", "Bicep exercise focusing on brachialis muscle.", "hammer-curl.jpg"],
    ["Sumo Deadlifts", "Legs", "Wide-stance deadlift variation for inner thighs and back.", "sumo-deadlift.jpg"],
    ["Calf Raises", "Legs", "Exercise targeting the calf muscles.", "calf-raise.jpg"],
    ["Shrugs", "Shoulders", "Exercise focusing on trapezius muscles.", "shrug.jpg"],
  

  ];

  const stmt = db.prepare("INSERT INTO exercises (name, muscle_group, description, image) VALUES (?, ?, ?, ?)");
  exercises.forEach(ex => stmt.run(ex));
  stmt.finalize(() => {
    console.log("Exercises with images inserted!");
    db.close();
  });
});
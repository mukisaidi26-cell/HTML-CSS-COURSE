
const students = [
  { name: "mukisa", score: 85 },
  { name: "Idi", score: 42 },
  { name: "Amooti", score: 91 },
  { name: "larrie", score: 37 },
  { name: "Uncle p", score: 76 }
];

console.log("=== All Students ===");
students.forEach(student => {
  console.log(`${student.name}: ${student.score}`);
});

const passed = students.filter(student => student.score >= 50);
console.log("\n=== Students Who Scored 50 or Above ===");
passed.forEach(student => {
  console.log(`${student.name}: ${student.score}`);
});
const names = students.map(student => student.name);
console.log("\n=== Student Names ===");
console.log(names.join(", "));

const total = students.reduce((sum, student) => sum + student.score, 0);
const average = (total / students.length).toFixed(2);
console.log("\n=== Class Average ===");
console.log(`Average Score: ${average}`);
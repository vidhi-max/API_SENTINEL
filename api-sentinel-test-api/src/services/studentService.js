let students = [
  { id: 1, name: 'Aarav', course: 'Computer Science' },
  { id: 2, name: 'Mira', course: 'Mathematics' }
];

function getAll() {
  return students;
}

function getById(id) {
  return students.find((student) => student.id === id);
}

function create({ name, course }) {
  const nextId = students.length
    ? Math.max(...students.map((student) => student.id)) + 1
    : 1;
  const student = { id: nextId, name, course };
  students.push(student);
  return student;
}

function reset() {
  students = [
    { id: 1, name: 'Aarav', course: 'Computer Science' },
    { id: 2, name: 'Mira', course: 'Mathematics' }
  ];
}

module.exports = { getAll, getById, create, reset };

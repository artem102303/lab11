const students = [
  { name: "Іван", course: 3, gpa: 90 },
  { name: "Марія", course: 1, gpa: 82 },
  { name: "Олег", course: 2, gpa: 88 },
  { name: "Анна", course: 1, gpa: 95 },
  { name: "Петро", course: 4, gpa: 80 }
];

const filterAndSortStudents = (students) => {
  return students
    .filter(student => student.gpa > 85)
    .sort((a, b) => a.course - b.course);
};

console.log(filterAndSortStudents(students));
const students = [
    { name: "Soudha", mark: 85 },
    { name: "Rahul", mark: 40 },
    { name: "Aisha", mark: 70 },
    { name: "John", mark: 30 },
    { name: "Neha", mark: 95 }
];

const passedStudents = students.filter(student => student.mark >= 50);

console.log(passedStudents);
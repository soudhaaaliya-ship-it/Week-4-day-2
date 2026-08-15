//Dashboard Stats

const students = [
    { name: "Soudha", mark: 85 },
    { name: "Rahul", mark: 40 },
    { name: "Aisha", mark: 70 },
    { name: "John", mark: 30 },
    { name: "Neha", mark: 95 }
];

const totalMarks = students
    .filter(student => student.mark >= 50)
    .map(student => student.mark)
    .reduce((sum, mark) => sum + mark, 0);

console.log(totalMarks);
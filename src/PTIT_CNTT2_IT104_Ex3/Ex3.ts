interface student {
    name: string;
    age: number;
    email: string;
}

const students: student[] = [   
    { name: "Kien", age: 20, email: "kien@gmail.com" },
    { name: "Do Tri Bong", age: 99, email: "bong@gmail.com" },
    { name: "Huy", age: 101, email: "huy@gmail.com" },
];

function displayStudents(students: student[]): void {
    students.forEach(student => {
        console.log(`Ten toi la ${student.name}, toi ${student.age} tuoi va email cua toi la ${student.email}`);
    });
}

displayStudents(students);


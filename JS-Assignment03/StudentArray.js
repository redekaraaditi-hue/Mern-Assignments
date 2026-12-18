const Student = [
    {
       id: 1,
        name: "Rahul Patil",
        email: "rahul@gmail.com",
        course: "MERN Stack",
        marks: 85,
        city: "Pune",
        isActive: true
    },
    {
        id: 2,
        name: "Priya Sharma",
        email: "priya@gmail.com",
        course: "Java",
        marks: 92,
        city: "Mumbai",
        isActive: true
    },
    {
        id: 3,
        name: "Amit Deshmukh",
        email: "amit@gmail.com",
        course: "Python",
        marks: 68,
        city: "Pune",
        isActive: false
    },
    {
        id: 4,
        name: "Sneha Joshi",
        email: "sneha@gmail.com",
        course: "MERN Stack",
        marks: 75,
        city: "Nashik",
        isActive: true
    },
    {
        id: 5,
        name: "Rohan Shinde",
        email: "rohan@gmail.com",
        course: "Java",
        marks: 55,
        city: "Mumbai",
        isActive: true
    },
    {
        id: 6,
        name: "Neha Pawar",
        email: "neha@gmail.com",
        course: "Python",
        marks: 88,
        city: "Pune",
        isActive: true
    }
];

// 1. Display all student records

console.log("All Student Records:")
Student.forEach(student => {
    console.log(`ID: ${student.id}, Name: ${student.name}, Email: ${student.email}, Course: ${student.course}, Marks: ${student.marks}, City: ${student.city}, Active: ${student.isActive}`);
});  

// 2. Display name, email and course using map()
const studentDetails= Student.map(student => {
    return {
        name: student.name,
        email: student.email,
        course: student.course
    };
});
console.log("Student Details:")
studentDetails.forEach(detail => {
    console.log(`Name: ${detail.name}, Email: ${detail.email}, Course: ${detail.course}`);
});

// 3. Display MERN Stack students using filter()
const mernStudents = Student.filter(student => student.course === "MERN Stack");
console.log("MERN Stack Students:") 
mernStudents.forEach(student => {
    console.log(`ID: ${student.id}, Name: ${student.name}, Email: ${student.email}, Marks: ${student.marks}, City: ${student.city}, Active: ${student.isActive}`);
});

// 4. Display students who scored more than 75 marks

console.log("4. Students Scoring More Than 75:");

const highScorers = Student.filter((student) => {
    return student.marks > 75;
});

console.log(highScorers);


// 5. Find student whose ID is 3

console.log("5. Student With ID 3:");

const studentById = Student.find((student) => {
    return student.id === 3;
});

console.log(studentById);


// 6. Sort students by marks in descending order

console.log("6. Students Sorted By Marks (Descending):");

const sortedStudents = [ ...Student ].sort((a, b) => {
    return b.marks - a.marks;
});

console.log(sortedStudents);


// 7. Display all student names in uppercase

console.log("7. Student Names In Uppercase:");

const upperCaseNames = Student.map((student) => {
    return student.name.toUpperCase();
});

console.log(upperCaseNames);




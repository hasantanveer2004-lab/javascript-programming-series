
// Students Array

let students = [
    { name: "Ali", marks: 80 },
    { name: "Ahmed", marks: 45 },
    { name: "Usman", marks: 60 },
    { name: "Hamza", marks: 35 },
    { name: "Hassan", marks: 90 }
];

// Show Original Students

document.getElementById("original").innerHTML =
    students.map(student =>
        `<p>${student.name} : ${student.marks}</p>`
    ).join("");


// MAP METHOD

function useMap() {

    let result = students.map(student => {
        return {
            name: student.name,
            marks: student.marks + 5
        };
    });

    document.getElementById("result").innerHTML =
        "<h2>Map Method (Bonus Marks)</h2>" +
        result.map(student =>
            `<p>${student.name} : ${student.marks}</p>`
        ).join("");
}


// FILTER METHOD

function useFilter() {

    let result = students.filter(student => {
        return student.marks >= 50;
    });

    document.getElementById("result").innerHTML =
        "<h2>Filter Method (Passed Students)</h2>" +
        result.map(student =>
            `<p>${student.name} : ${student.marks}</p>`
        ).join("");
}


// REDUCE METHOD

function useReduce() {

    let total = students.reduce((sum, student) => {
        return sum + student.marks;
    }, 0);

    document.getElementById("result").innerHTML =
        `<h2>Reduce Method</h2>
         <p>Total Students Marks: ${total}</p>`;
}

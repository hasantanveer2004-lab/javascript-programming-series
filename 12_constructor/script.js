
// Constructor Function

function Student(name, age, course) {
    this.name = name;
    this.age = age;
    this.course = course;
}

// Function to add student

function addStudent() {

    let name = document.getElementById("name").value;
    let age = document.getElementById("age").value;
    let course = document.getElementById("course").value;

    // Creating Object using Constructor

    let student1 = new Student(name, age, course);

    // Display Student Information

    document.getElementById("output").innerHTML =
        "Name: " + student1.name + "<br>" +
        "Age: " + student1.age + "<br>" +
        "Course: " + student1.course;
}

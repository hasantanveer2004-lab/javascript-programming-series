
// Parent Class
class Person {

    constructor(name, age) {
        this.name = name;
        this.age = age;
    }

    showDetails() {
        return "Name: " + this.name +
               "<br>Age: " + this.age;
    }
}

// Child Class
class Student extends Person {

    constructor(name, age, course) {

        // Calling Parent Constructor
        super(name, age);

        this.course = course;
    }

    showStudentDetails() {

        return this.showDetails() +
               "<br>Course: " + this.course;
    }
}

// Function to Display Data
function showStudent() {

    let name = document.getElementById("name").value;
    let age = document.getElementById("age").value;
    let course = document.getElementById("course").value;

    let student1 = new Student(name, age, course);

    document.getElementById("result").innerHTML =
        student1.showStudentDetails();
}

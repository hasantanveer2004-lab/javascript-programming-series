
class Student {

    constructor(name, age, course) {
        this.name = name;
        this.age = age;
        this.course = course;
    }

    showDetails() {
        return "Name: " + this.name +
               "<br>Age: " + this.age +
               "<br>Course: " + this.course;
    }
}

function addStudent() {

    let name = document.getElementById("name").value;
    let age = document.getElementById("age").value;
    let course = document.getElementById("course").value;

    let student1 = new Student(name, age, course);

    document.getElementById("result").innerHTML =
        student1.showDetails();
}

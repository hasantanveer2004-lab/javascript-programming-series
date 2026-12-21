
// Parent Class
class Person {

    constructor(name, age) {
        this.name = name;
        this.age = age;
    }

    showPerson() {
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

    showStudent() {

        // Using super to call Parent Method
        let personInfo = super.showPerson();

        return personInfo +
               "<br>Course: " + this.course;
    }
}

// Creating Object
let student1 = new Student("Ali", 20, "JavaScript");

// Display Function
function showStudent() {

    document.getElementById("result").innerHTML =
        student1.showStudent();
}

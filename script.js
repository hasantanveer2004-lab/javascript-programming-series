
// JavaScript Variables

let name = "Ali";
const age = 22;
var city = "Gujrat";

document.getElementById("variables").innerHTML =
    "Name: " + name + "<br>" +
    "Age: " + age + "<br>" +
    "City: " + city;


// JavaScript Data Types

let myString = "Hello JavaScript";
let myNumber = 100;
let myBoolean = true;
let myUndefined;
let myNull = null;
let myArray = ["HTML", "CSS", "JavaScript"];
let myObject = {
    name: "Ali",
    age: 22
};

document.getElementById("datatypes").innerHTML =
    "String: " + myString + "<br>" +
    "Number: " + myNumber + "<br>" +
    "Boolean: " + myBoolean + "<br>" +
    "Undefined: " + myUndefined + "<br>" +
    "Null: " + myNull + "<br>" +
    "Array: " + myArray + "<br>" +
    "Object Name: " + myObject.name;


// Button Function

function showMessage() {
    document.getElementById("message").innerHTML =
        "Welcome to JavaScript Programming!";
}

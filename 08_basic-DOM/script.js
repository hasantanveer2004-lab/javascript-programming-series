
// 1. Change Text
function changeText() {
    let name = document.getElementById("userInput").value;

    document.getElementById("heading").innerHTML =
        "Welcome " + name;

    document.getElementById("result").innerHTML =
        "Hello " + name;
}

// 2. Change Color
function changeColor() {
    document.getElementById("para").style.color = "red";

    document.getElementById("para").style.fontSize = "25px";
}

// 3. Add New Element
function addElement() {
    document.getElementById("newElement").innerHTML =
        "<p>New Element Added Successfully!</p>";
}

// 4. Remove Element
function removeElement() {
    document.getElementById("newElement").innerHTML = "";
}

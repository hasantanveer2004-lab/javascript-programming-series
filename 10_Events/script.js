
// Click Event
function clickEvent() {
    alert("Button Clicked!");
}

// Double Click Event
function doubleClick() {
    alert("Button Double Clicked!");
}

// Mouse Over Event
function mouseOver(element) {
    element.style.color = "red";
    element.innerHTML = "Mouse is Over Me!";
}

// Mouse Out Event
function mouseOut(element) {
    element.style.color = "black";
    element.innerHTML = "Move Mouse Over Me";
}

// Change Event
function changeColor(element) {
    document.body.style.backgroundColor = element.value;
}

// Key Up Event
function showText() {
    let text = document.getElementById("myInput").value;

    document.getElementById("output").innerHTML = text;
}

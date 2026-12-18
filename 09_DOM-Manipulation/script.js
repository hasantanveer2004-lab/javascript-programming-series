
// 1. Change Heading Text
function changeText() {
    document.getElementById("heading").innerText =
    "Welcome to JavaScript!";
}


// 2. Change Background Color
function changeColor() {
    document.body.style.backgroundColor = "lightblue";
}


// 3. Change Text Color
function changeTextColor() {
    document.getElementById("heading").style.color = "red";
}


// 4. Add New Fruit
function addFruit() {

    let input = document.getElementById("fruitInput");

    let fruitName = input.value;

    if (fruitName === "") {
        alert("Please enter a fruit name!");
        return;
    }

    let li = document.createElement("li");

    li.innerText = fruitName + " ";

    let deleteBtn = document.createElement("button");

    deleteBtn.innerText = "Delete";

    deleteBtn.onclick = function() {
        li.remove();
    };

    li.appendChild(deleteBtn);

    document.getElementById("fruitList").appendChild(li);

    input.value = "";
}


// 5. Remove Fruit
function removeFruit(button) {
    button.parentElement.remove();
}


// 6. Hide Paragraph
function hidePara() {
    document.getElementById("myPara").style.display = "none";
}


// 7. Show Paragraph
function showPara() {
    document.getElementById("myPara").style.display = "block";
}

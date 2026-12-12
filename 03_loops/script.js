
function generateNumbers() {

    let output = "";

    for (let i = 1; i <= 20; i++) {

        if (i % 2 === 0) {

            output += `<div class="box even">
                ${i} <br> Even
            </div>`;

        } else {

            output += `<div class="box odd">
                ${i} <br> Odd
            </div>`;

        }
    }

    document.getElementById("numbers").innerHTML = output;
}

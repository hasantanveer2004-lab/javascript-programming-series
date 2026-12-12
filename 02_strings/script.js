
function showResults() {

    let str = document.getElementById("userString").value;

    if (str === "") {
        alert("Please enter a string!");
        return;
    }

    let results = `
        <div class="result-box">
            <strong>Original String:</strong> ${escapeHTML(str)}
        </div>

        <div class="result-box">
            <strong>1. Length:</strong> ${str.length}
        </div>

        <div class="result-box">
            <strong>2. Uppercase:</strong> ${escapeHTML(str.toUpperCase())}
        </div>

        <div class="result-box">
            <strong>3. Lowercase:</strong> ${escapeHTML(str.toLowerCase())}
        </div>

        <div class="result-box">
            <strong>4. Trim:</strong> ${escapeHTML(str.trim())}
        </div>

        <div class="result-box">
            <strong>5. First Character:</strong> ${escapeHTML(str.charAt(0))}
        </div>

        <div class="result-box">
            <strong>6. Last Character:</strong> ${escapeHTML(str.charAt(str.length - 1))}
        </div>

        <div class="result-box">
            <strong>7. Slice (0, 5):</strong> ${escapeHTML(str.slice(0, 5))}
        </div>

        <div class="result-box">
            <strong>8. Replace (a with @):</strong> ${escapeHTML(str.replace(/a/gi, "@"))}
        </div>

        <div class="result-box">
            <strong>9. Includes (JavaScript):</strong> ${str.includes("JavaScript")}
        </div>

        <div class="result-box">
            <strong>10. Starts With (A):</strong> ${str.startsWith("A")}
        </div>

        <div class="result-box">
            <strong>11. Ends With (a):</strong> ${str.endsWith("a")}
        </div>

        <div class="result-box">
            <strong>12. Repeat (2 times):</strong> ${escapeHTML(str.repeat(2))}
        </div>

        <div class="result-box">
            <strong>13. Index Of (a):</strong> ${str.indexOf("a")}
        </div>

        <div class="result-box">
            <strong>14. Last Index Of (a):</strong> ${str.lastIndexOf("a")}
        </div>

        <div class="result-box">
            <strong>15. Split:</strong> ${escapeHTML(JSON.stringify(str.split(" ")))}
        </div>

        <div class="result-box">
            <strong>16. Concat:</strong> ${escapeHTML(str.concat(" Welcome!"))}
        </div>

        <div class="result-box">
            <strong>17. Substring (0, 5):</strong> ${escapeHTML(str.substring(0, 5))}
        </div>
    `;

    document.getElementById("results").innerHTML = results;
}

function escapeHTML(value) {
    return value.replace(/[&<>"']/g, function(char) {
        return {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        }[char];
    });
}

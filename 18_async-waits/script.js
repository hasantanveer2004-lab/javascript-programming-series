
// Creating a Promise
function getData() {
    return new Promise((resolve, reject) => {

        setTimeout(() => {
            resolve({
                name: "Hasan",
                age: 22,
                city: "Pakistan"
            });
        }, 2000);

    });
}

// Using Async and Await
async function getUser() {

    document.getElementById("message").innerText =
        "Loading data...";

    document.getElementById("userData").innerHTML = "";

    try {

        // Wait for Promise to complete
        const data = await getData();

        document.getElementById("message").innerText =
            "Data Loaded Successfully!";

        document.getElementById("userData").innerHTML = `
            <p><b>Name:</b> ${data.name}</p>
            <p><b>Age:</b> ${data.age}</p>
            <p><b>City:</b> ${data.city}</p>
        `;

    } catch (error) {

        document.getElementById("message").innerText =
            "Something went wrong!";

    }
}

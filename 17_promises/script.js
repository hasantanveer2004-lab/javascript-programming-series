// Creating a Promise

function getStudentData() {

    return new Promise((resolve, reject) => {

        console.log("Loading student data...");

        setTimeout(() => {

            let success = true;

            if (success) {

                resolve({
                    name: "Hasan",
                    age: 20,
                    course: "JavaScript"
                });

            } else {

                reject("Failed to load student data!");

            }

        }, 2000);

    });

}


// Calling the Promise

function loadStudent() {

    document.getElementById("message").innerText =
        "Please wait... Loading data";

    document.getElementById("result").innerText = "";

    getStudentData()

        .then((data) => {

            document.getElementById("message").innerText =
                "Student data loaded successfully!";

            document.getElementById("result").innerHTML =
                "Name: " + data.name + "<br>" +
                "Age: " + data.age + "<br>" +
                "Course: " + data.course;

        })

        .catch((error) => {

            document.getElementById("message").innerText =
                "Something went wrong!";

            document.getElementById("result").innerText = error;

        });

}
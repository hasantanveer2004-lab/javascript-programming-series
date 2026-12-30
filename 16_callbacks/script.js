
function registerStudent(callback) {
    setTimeout(() => {
        document.getElementById("result").innerHTML =
            "1. Student Registered Successfully!";

        callback();
    }, 1000);
}

function enrollCourse(callback) {
    setTimeout(() => {
        document.getElementById("result").innerHTML =
            "2. Student Enrolled in Course!";

        callback();
    }, 1000);
}

function completePayment(callback) {
    setTimeout(() => {
        document.getElementById("result").innerHTML =
            "3. Payment Completed Successfully!";

        callback();
    }, 1000);
}

function startRegistration() {

    registerStudent(() => {

        enrollCourse(() => {

            completePayment(() => {

                document.getElementById("result").innerHTML =
                    "Congratulations! Registration Completed.";

            });

        });

    });

}

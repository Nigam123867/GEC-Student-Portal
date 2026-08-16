function openLogin() {

    document.getElementById("loginModal").style.display = "grid";

}


function closeLogin() {

    document.getElementById("loginModal").style.display = "none";

}


// ===============================
// LOGIN BUTTON
// ===============================

function login() {

    const studentId =
        document.getElementById("studentId").value;

    const password =
        document.getElementById("password").value;


    if (studentId === "" || password === "") {

        showMessage(
            "Please enter Student ID and Password."
        );

        return;
    }


    showMessage(
        "Demo Login Successful!"
    );


    closeLogin();

}


// ===============================
// MESSAGE
// ===============================

function showMessage(text) {

    const message =
        document.getElementById("message");


    message.innerText = text;

    message.style.display = "block";


    setTimeout(function () {

        message.style.display = "none";

    }, 2500);

}


// ===============================
// TIMETABLE
// ===============================

function showTimetable() {

    showMessage(
        "Timetable: Monday - Friday | 9:00 AM - 4:00 PM"
    );

}


// ===============================
// CLOSE LOGIN BY CLICKING OUTSIDE
// ===============================

window.onclick = function(event) {

    const modal =
        document.getElementById("loginModal");


    if (event.target === modal) {

        closeLogin();

    }

};
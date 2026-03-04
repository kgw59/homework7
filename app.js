console.log("Hello World!");

const name = "Kelvin";
let hasDownloadedResume = false;

function showGreeting(name) {
    return "Hello! My name is " + name + " and welcome to my portfolio!";
}

window.onload = function () {

    const greetingElement = document.getElementById("greeting");

    greetingElement.textContent = showGreeting(name);

    const resumeButton = document.getElementById("downloadResume");

    resumeButton.addEventListener("click", function () {

        if (!hasDownloadedResume) {
            alert("Resume is being Downloaded");
            hasDownloadedResume = true;
        }

    });

    const deadline = new Date("2026-05-31");
    const remainingDays = daysUntilDeadline(deadline);

    console.log(remainingDays);

    const deadlineDisplay = document.getElementById("deadlineDays");

    if (deadlineDisplay) {
        deadlineDisplay.textContent = remainingDays + " days remaining";
    }

};

function daysUntilDeadline(deadlineDate) {

    const today = new Date();

    const difference = deadlineDate - today;

    const days = Math.ceil(difference / (1000 * 60 * 60 * 24));

    return days;

}
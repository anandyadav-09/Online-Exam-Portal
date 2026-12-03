
let remainingSeconds = 60;

function startExamTimer() {
    let timer = setInterval(function () {
        if (remainingSeconds <= 0) {
            clearInterval(timer);
            alert("Time is over! Exam submitted.");
        } else {
            console.log("Time Remaining: " + remainingSeconds + " seconds");
            remainingSeconds--;
        }
    }, 1000);
}

startExamTimer();
console.log("Online Exam Timer Feature Successfully Implemented");

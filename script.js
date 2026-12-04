

// Store the two numbers in the current multiplication problem
let numberA;
let numberB;

// Keep track of the user's score
let score = 0;
let questionCount = 0;


// Generate a new multiplication problem
function generateProblem() {

    // Generate two random integers between 1 and 12
    numberA = Math.floor(Math.random() * 12) + 1;
    numberB = Math.floor(Math.random() * 12) + 1;

    // Display the numbers in the HTML document
    document.getElementById("numberA").textContent = numberA;
    document.getElementById("numberB").textContent = numberB;

}


// Generate the first problem when the app loads
generateProblem();


// Check the user's answer
function checkAnswer() {

    // Make sure the answer field is not empty
    if (document.getElementById("answer").value === "") {

        document.getElementById("feedback").textContent =
            "Please enter an answer.";

        return;
    }

    // Get the value entered by the user
    let userAnswer = Number(document.getElementById("answer").value);

    // Calculate the correct answer
    let correctAnswer = numberA * numberB;

    // Compare the answers
    if (userAnswer === correctAnswer) {

        document.getElementById("feedback").textContent =
            "Correct! Well done.";

    } else {

        document.getElementById("feedback").textContent =
            "Not quite. Try again!";

    }

}


// Listen for clicks on the Check Answer button
document.getElementById("checkButton").addEventListener("click", checkAnswer);


// Listen for clicks on the Next Problem button
document.getElementById("nextButton").addEventListener("click", function() {

    // Generate a new multiplication problem
    generateProblem();

    // Clear the previous answer
    document.getElementById("answer").value = "";

    // Clear the previous feedback message
    document.getElementById("feedback").textContent = "";

});


// Register the service worker for offline support
if ("serviceWorker" in navigator) {

    window.addEventListener("load", function() {

        navigator.serviceWorker.register("/Multiply/service-worker.js")
            .then(function() {
                console.log("Service Worker registered successfully.");
            })
            .catch(function(error) {
                console.log("Service Worker registration failed:", error);
            });

    });

}



// SECTION NAVIGATION

const welcomeSection = document.getElementById("welcome");
const memoriesSection = document.getElementById("memories");
const quizSection = document.getElementById("quiz");

const startBtn = document.getElementById("startBtn");
const quizBtn = document.getElementById("quizBtn");

startBtn.addEventListener("click", () => {
    welcomeSection.classList.add("hidden");
    memoriesSection.classList.remove("hidden");

    memoriesSection.scrollIntoView({
        behavior: "smooth"
    });
});

quizBtn.addEventListener("click", () => {
    memoriesSection.classList.add("hidden");
    quizSection.classList.remove("hidden");

    quizSection.scrollIntoView({
        behavior: "smooth"
    });
});


// QUIZ EMAIL SUBMISSION

const quizForm = document.getElementById("quizForm");
const submitBtn = document.getElementById("submitBtn");
const thankYou = document.getElementById("thankYou");

// Replace this with YOUR email address
const YOUR_EMAIL = "YOUR_EMAIL_HERE";

quizForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    submitBtn.disabled = true;
    submitBtn.textContent = "Sending... 💜";

    const formData = new FormData(quizForm);

    try {
        const response = await fetch(
            "https://formsubmit.co/ajax/attakhan546601@gmail.com",
            {
                method: "POST",
                body: formData,
                headers: {
                    "Accept": "application/json"
                }
            }
        );

        if (!response.ok) {
            throw new Error("Submission failed");
        }

        // Hide the form and show confirmation
        quizForm.classList.add("hidden");
        thankYou.classList.remove("hidden");

    } catch (error) {
        alert("Something went wrong. Please try again.");

        submitBtn.disabled = false;
        submitBtn.textContent = "Send my answers 💜";
    }
});

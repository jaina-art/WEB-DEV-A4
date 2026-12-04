// Quiz Questions Array
const quizQuestions = [
    {
        question: "What is the capital of France?",
        answer: "paris",
        hint: "It is known as the City of Light."
    },
    {
        question: "Which planet is known as the Red Planet?",
        answer: "mars",
        hint: "It is the fourth planet from the Sun."
    },
    {
        question: "What is the largest ocean on Earth?",
        answer: "pacific ocean",
        hint: "It lies between Asia and the Americas."
    },
    {
        question: "What programming language runs directly in web browsers?",
        answer: "javascript",
        hint: "It shares part of its name with Java."
    },
    {
        question: "How many continents are there on Earth?",
        answer: "7",
        hint: "More than 5 but less than 10."
    },
    {
        question: "What is the largest mammal in the world?",
        answer: "blue whale",
        hint: "It lives in the ocean."
    },
    {
        question: "Which country is famous for the pyramids?",
        answer: "egypt",
        hint: "It is located in North Africa."
    }
];

// Function to Run Quiz
function runQuiz() {
    let score = 0;

    alert("Welcome to the JavaScript Quiz Game!");

    // Loop through all questions
    for (let i = 0; i < quizQuestions.length; i++) {
        let userAnswer = prompt(
            `Question ${i + 1} of ${quizQuestions.length}\n\n${quizQuestions[i].question}`
        );

        // Handle Cancel button
        if (userAnswer === null) {
            alert("Quiz cancelled.");
            return;
        }

        // Normalize Input
        userAnswer = userAnswer.toLowerCase().trim();

        // Check Answer
        if (userAnswer === quizQuestions[i].answer) {
            score++;
            alert("✅ Correct! Great job!");
        } else {
            alert(
                `❌ Incorrect!\nHint: ${quizQuestions[i].hint}\nCorrect Answer: ${quizQuestions[i].answer}`
            );
        }
    }

    // Score-Based Message
    let message = "";

    if (score === quizQuestions.length) {
        message = "🏆 Perfect Score! Outstanding!";
    } else if (score >= 5) {
        message = "🌟 Excellent Performance!";
    } else if (score >= 3) {
        message = "👍 Good Job!";
    } else {
        message = "📚 Keep Practicing!";
    }

    // Final Result
    alert(
        `${message}\n\nYour Score: ${score}/${quizQuestions.length}`
    );

    // Restart Option
    let restart = confirm("Would you like to play again?");

    if (restart) {
        runQuiz();
    } else {
        alert("Thanks for playing the quiz!");
    }
}

// Start Quiz
runQuiz();
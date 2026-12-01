const questionBox = document.querySelector(".question")
const options = document.querySelector(".options button")

const questions = [
    {
        question: "What is my name?",
        options: ["Chase","Foreman","Wilson","Gregory"],
        correct: 3
    }
]

function loadQuestion() {
    const randomIndex = Math.floor(Math.random() * questions.length)
    currentQuestion = questions[randomIndex]

    questionBox.textContent = currentQuestion.question
    
}

window.onload = loadQuestion()
const questionBox = document.querySelector(".question")
const options = document.querySelectorAll(".options button")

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
    
    options.forEach((button, index) => {
        button.textContent = currentQuestion.options[index]

        button.onclick = function() {
            const correctAudio = new Audio("assets/correct.mp3")

            const wrongSounds = [
                "assets/wrong.mp3",
                "assets/wrong2.mp3"
            ]
            const wrongAudio = new Audio(wrongSounds[Math.floor(Math.random() * wrongSounds.length)])
            if (index === currentQuestion.correct) {
                correctAudio.play()
            } else {
                wrongAudio.play()
            }   
        }
    })
}

window.onload = loadQuestion()
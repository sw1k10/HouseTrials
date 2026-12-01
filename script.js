const questionBox = document.querySelector(".question")
const options = document.querySelectorAll(".options button")

const questions = [
    {
        question: "What is my name?",
        options: ["Chase","Foreman","Wilson","Gregory"],
        correct: 3
    },
    {
        question: "You should get diagnosed with ____",
        options: ["Sarcoidosis", "Amyloidosis", "Lupus", "AutoImmune Disease"],
        correct:2
    },
    {
        question: "I can't live without ___",
        options: ["Advil", "Vicodin", "Tylenol", "Placebos"],
        correct:1
    }
]

function loadQuestion() {
    const randomIndex = Math.floor(Math.random() * questions.length)
    currentQuestion = questions[randomIndex]

    questionBox.textContent = currentQuestion.question
    
    options.forEach((button, index) => {
        button.textContent = currentQuestion.options[index]

        button.disabled = false
        button.style.backgroundColor = "rgb(42, 128, 161)"


        button.onclick = function() {
            options.forEach(btn => btn.disabled = true)
            const correctAudio = new Audio("assets/correct.mp3")

            const wrongSounds = [
                "assets/wrong.mp3",
                "assets/wrong2.mp3"
            ]
            const wrongAudio = new Audio(wrongSounds[Math.floor(Math.random() * wrongSounds.length)])
            if (index === currentQuestion.correct) {
                correctAudio.play()
                button.style.backgroundColor = "green"
            } else {
                wrongAudio.play()
                button.style.backgroundColor = "red"
            }   
            setTimeout(function() {
                loadQuestion();
            }, 1500)
        }
    })
}

window.onload = loadQuestion()
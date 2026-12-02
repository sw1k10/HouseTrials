const questionBox = document.querySelector(".question")
const options = document.querySelectorAll(".options button")
const quizContainer = document.querySelector(".quiz")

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
    },
    {
        question: "Which clinic do I work in?",
        options: ["Princeton-Plainboro Teaching Hospital", "Bharatpur Hospital", "Chitwan Medical College", "Valmiki Infirmary"],
        correct: 0
    },
    {
        question: "Who is my bestfriend? (Tho hes in Oncology)",
        options: ["Cuddy", "Stacy", "Wilson", "Cameroon"],
        correct: 2
    },
    {
        question: "Who do i flirt the most with?",
        options: ["Cuddy", "Stacy", "Amber", "Cameroon"],
        correct: 0
    }
]

function loadQuestion() {
    quizContainer.classList.add("fade-out")
    
    setTimeout(function() {
        const randomIndex = Math.floor(Math.random() * questions.length)
        const currentQuestion = questions[randomIndex]

        questionBox.textContent = currentQuestion.question

        options.forEach((button, index) => {
            button.textContent = currentQuestion.options[index]
            button.disabled = false
            button.style.backgroundColor = "rgb(42, 120, 161)"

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
                    loadQuestion()
                }, 1500)
            }
        })
        quizContainer.classList.remove("fade-out")
    }, 400)
}

window.onload = loadQuestion

document.addEventListener("keydown", function(event){
    const keyIndex = parseInt(event.key) - 1

    if (keyIndex >= 0 && keyIndex < options.length) {
        const targetButton = options[keyIndex]

        if (!targetButton.disabled) {
            targetButton.click()
        }
    }
})


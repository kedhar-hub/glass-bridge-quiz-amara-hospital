// Patient Safety Week Quiz Questions
const questions = [
    // Level 1
    { level: 1, text: "Why is hand hygiene important in hospitals?", options: ["It prevents infections", "It makes hands smell good", "It’s unnecessary", "It’s only for doctors"], correct: 0 },
    { level: 1, text: "What should you do before taking medicine?", options: ["Check the label", "Ask a friend", "Take without checking", "Ignore the instructions"], correct: 0 },

    // Level 2
    { level: 2, text: "Why should you speak up if something looks wrong?", options: ["To ensure safety", "To be annoying", "To delay treatment", "To waste time"], correct: 0 },
    { level: 2, text: "Who is responsible for patient safety?", options: ["Doctors only", "Nurses only", "Everyone in the hospital", "Visitors only"], correct: 2 },

    // Level 3
    { level: 3, text: "What should you tell your doctor before treatment?", options: ["Past illnesses", "Favorite food", "Hobbies", "None of these"], correct: 0 },
    { level: 3, text: "Why is double-checking the medicine dose important?", options: ["To avoid errors", "To confuse the patient", "It’s not important", "Only for experiments"], correct: 0 },

    // Level 4
    { level: 4, text: "What is the first thing you should do in case of an emergency?", options: ["Call for help", "Run away", "Record a video", "Wait quietly"], correct: 0 },
    { level: 4, text: "Why should visitors follow hospital rules?", options: ["To keep everyone safe", "To avoid fun", "To irritate patients", "Rules are optional"], correct: 0 },

    // Level 5
    { level: 5, text: "How can patients participate in their own safety?", options: ["Asking questions", "Staying silent", "Ignoring symptoms", "Avoiding the doctor"], correct: 0 },
    { level: 5, text: "Why is reporting near misses important?", options: ["To prevent future errors", "To blame others", "It’s unnecessary", "For fun"], correct: 0 }
];

let currentLevel = 1;
let questionIndex = 0;
let timeLeft = 300; // 5 minutes in seconds
let timerInterval;

function startQuiz(){
    document.getElementById('feedback').textContent = '';
    showQuestion();
    startTimer();
}

function startTimer(){
    timerInterval = setInterval(() => {
        timeLeft--;
        document.getElementById('timer').textContent = "Time left: " + timeLeft + "s";
        if(timeLeft <= 0){
            clearInterval(timerInterval);
            document.getElementById('feedback').textContent = "⏰ Time's up!";
            disableOptions();
        }
    }, 1000);
}

function showQuestion(){
    const q = getCurrentQuestion();
    if(!q){
        clearInterval(timerInterval);
        document.getElementById('feedback').textContent = "🎉 Quiz completed!";
        return;
    }
    document.getElementById('question').textContent = `Level ${currentLevel}: ${q.text}`;
    const optionsDiv = document.getElementById('options');
    optionsDiv.innerHTML = '';
    q.options.forEach((opt, i) => {
        const btn = document.createElement('button');
        btn.textContent = opt;
        btn.onclick = () => checkAnswer(i);
        optionsDiv.appendChild(btn);
    });
}

function getCurrentQuestion(){
    let count = 0;
    for(let q of questions){
        if(q.level === currentLevel){
            if(count === questionIndex){
                return q;
            }
            count++;
        }
    }
    return null;
}

function checkAnswer(selected){
    const q = getCurrentQuestion();
    const feedbackDiv = document.getElementById('feedback');
    if(selected === q.correct){
        feedbackDiv.textContent = "✅ You're right!";
    } else {
        feedbackDiv.textContent = "❌ Wrong answer!";
    }

    // Move to next question after 1 second
    setTimeout(() => {
        questionIndex++;
        if(questionIndex >= 2){
            currentLevel++;
            questionIndex = 0;
            if(currentLevel > 5){
                clearInterval(timerInterval);
                document.getElementById('feedback').textContent = "🎉 Congratulations! You completed the quiz.";
                disableOptions();
                return;
            } else {
                document.getElementById('feedback').textContent = `🎉 Congratulations! You passed Level ${currentLevel - 1}`;
            }
        }
        showQuestion();
    }, 1000);
}

function disableOptions(){
    const buttons = document.querySelectorAll('#options button');
    buttons.forEach(btn => btn.disabled = true);
}

window.onload = startQuiz;

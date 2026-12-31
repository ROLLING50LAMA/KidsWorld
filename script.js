function playSound(letter, button) {

    // Remove highlight from all alphabet buttons
    let allButtons = document.querySelectorAll(".letters button");
    allButtons.forEach(btn => btn.classList.remove("active"));

    // Highlight clicked alphabet
    button.classList.add("active");

    // Play alphabet audio
    let audio = new Audio("assets/audio/" + letter + ".wav");
    audio.play();

    // Remove highlight after audio ends
    audio.onended = function () {
        button.classList.remove("active");
    };
}


function playNumber(number, button) {

    // Remove highlight from all number buttons
    let allButtons = document.querySelectorAll(".number-buttons button");
    allButtons.forEach(btn => btn.classList.remove("active"));

    // Highlight clicked button
    button.classList.add("active");

    // Play number audio
    let audio = new Audio("assets/audio/" + number + ".wav");
    audio.play();

    // Show number image
    let img = document.getElementById("numberImage");
    img.src = "assets/images/" + number + ".png";
    img.style.display = "block";

    // Remove highlight after audio ends
    audio.onended = function () {
        button.classList.remove("active");
    };
}

let selectedPrimary = [];

let secondaryMap = {
    "red+yellow": "orange",
    "yellow+blue": "green",
    "blue+red": "purple"
};

function selectPrimary(color) {

    // console.log("Clicked:", color);

    let audio = new Audio("assets/audio/" + color + ".mp3");
    audio.play().catch(err => console.error(err));

    if (selectedPrimary.length < 2) {
        selectedPrimary.push(color);
    }

    if (selectedPrimary.length === 2) {

        let a = selectedPrimary[0];
        let b = selectedPrimary[1];

        let result =
            secondaryMap[a + "+" + b] ||
            secondaryMap[b + "+" + a];

        if (result) {

            highlightSecondary(result);

            setTimeout(() => {
                new Audio("assets/audio/" + result + ".mp3").play();
            }, 700); // delay in ms
        }

        selectedPrimary = [];
    }
}

function playSecondary(color) {
    new Audio("assets/audio/" + color + ".mp3").play();
}

function highlightSecondary(color) {

    let wheel = document.querySelector(".secondary-wheel");

    wheel.style.opacity = "1";
    wheel.style.transform = "scale(1.12)";

    wheel.style.boxShadow = `
        0 0 25px ${color},
        0 0 50px ${color},
        0 0 80px ${color}
    `;

    setTimeout(() => {
        wheel.style.transform = "scale(1)";
        wheel.style.boxShadow = "none";
    }, 900);
}
let answers = ["red", "blue", "yellow", "green"];
let correctAnswer = "";

function playQuestion() {
    correctAnswer = answers[Math.floor(Math.random() * answers.length)];
    let audio = new Audio("assets/audio/" + correctAnswer + ".mp3");
    audio.play();
}

function checkAnswer(choice) {
    let buttons = document.querySelectorAll(".options button");
    buttons.forEach(btn => btn.classList.remove("correct", "wrong"));

    if (choice === correctAnswer) {
        event.target.classList.add("correct");
        new Audio("assets/audio/correct.mp3").play();
        document.getElementById("result").innerText = "✅ Correct!";
    } else {
        event.target.classList.add("wrong");
        new Audio("assets/audio/wrong.mp3").play();
        document.getElementById("result").innerText = "❌ Try again";
    }
}

let imageAnswers = ["apple", "banana", "orange"];
let correctImage = "";

function playImageQuestion() {
    correctImage = imageAnswers[Math.floor(Math.random() * imageAnswers.length)];
    new Audio("assets/audio/" + correctImage + ".mp3").play();
}

function checkImage(choice, element) {
    document.querySelectorAll(".image-options img")
        .forEach(img => img.classList.remove("correct", "wrong"));

    if (choice === correctImage) {
        element.classList.add("correct");
        new Audio("assets/audio/correct.mp3").play();
        document.getElementById("imageResult").innerText = "✅ Correct!";
    } else {
        element.classList.add("wrong");
        new Audio("assets/audio/wrong.mp3").play();
        document.getElementById("imageResult").innerText = "❌ Try again";
    }
}

let shapeAnswers = ["circle", "square", "triangle"];
let correctShape = "";

function playShapeQuestion() {
    correctShape = shapeAnswers[Math.floor(Math.random() * shapeAnswers.length)];
    new Audio("assets/audio/" + correctShape + ".mp3").play();
}

function checkShape(choice, element) {
    document.querySelectorAll(".shape")
        .forEach(s => s.classList.remove("correct", "wrong"));

    if (choice === correctShape) {
        element.classList.add("correct");
        new Audio("assets/audio/correct.mp3").play();
        document.getElementById("shapeResult").innerText = "✅ Correct!";
    } else {
        element.classList.add("wrong");
        new Audio("assets/audio/wrong.mp3").play();
        document.getElementById("shapeResult").innerText = "❌ Try again";
    }
}


/* ===== COLOR MIXER GAME ===== */

let mixerColors = [];
let mixerLocked = false;

const mixerMap = {
    "red+yellow": "orange",
    "yellow+blue": "green",
    "blue+red": "purple"
};

function selectMixer(color) {
    if (mixerLocked) return;

    mixerLocked = true;

    const audio = new Audio("assets/audio/" + color + ".mp3");
    audio.play();

    audio.onended = () => {
        mixerLocked = false;

        if (!mixerColors.includes(color)) {
            mixerColors.push(color);
        }

        if (mixerColors.length === 2) {
            const a = mixerColors[0];
            const b = mixerColors[1];

            const result =
                mixerMap[a + "+" + b] ||
                mixerMap[b + "+" + a];

            if (result) {
                const box = document.getElementById("mixResult");
                box.style.backgroundColor = result;

                setTimeout(() => {
                    new Audio("assets/audio/" + result + ".mp3").play();
                }, 400);
            }

            mixerColors = [];
        }
    };
}

function scrollToGame(id) {
    const section = document.getElementById(id);
    if (section) {
        section.scrollIntoView({ behavior: "smooth" });
    }
}



function openStory(name) {
    window.location.href = name + ".html";
}

function playColor(color) {
    new Audio("assets/audio/" + color + ".mp3").play();
}

function playStory(storyName) {

    const audio = new Audio("assets/audio/" + storyName + ".mp3");
    const paragraphs = document.querySelectorAll("#storyText p");

    paragraphs.forEach(p => p.classList.remove("active"));

    audio.play();

    audio.ontimeupdate = () => {
        let currentTime = audio.currentTime;

        paragraphs.forEach((p, index) => {
            let start = parseFloat(p.dataset.time);
            let next = index < paragraphs.length - 1
                ? parseFloat(paragraphs[index + 1].dataset.time)
                : audio.duration;

            if (currentTime >= start && currentTime < next) {
                paragraphs.forEach(x => x.classList.remove("active"));
                p.classList.add("active");
            }
        });
    };

    audio.onended = () => {
        paragraphs.forEach(p => p.classList.remove("active"));
    };
}

const toggle = document.getElementById("darkToggle");

toggle.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");

    // Save preference
    if (document.body.classList.contains("dark-mode")) {
        localStorage.setItem("theme", "dark");
        toggle.textContent = "☀️";
    } else {
        localStorage.setItem("theme", "light");
        toggle.textContent = "🌙";
    }
});

// Load saved theme
if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark-mode");
    toggle.textContent = "☀️";
}

// Capitulos
const chapters = [
    {
        story: "Chapter 1 - The Library. Sarah was _____ when she started _____.",
        answers: ["studying", "exploring"],
        options1: ["studying", "sleeping", "reading", "exploring"],
        options2: ["exploring", "sleeping", "reading", "studying"],
        image: "https://picsum.photos/id/12/500/250",
    },

    {
        story: "Chapter 2 - The Hidden Door. She _____ a secret key and _____ the old door.",
        answers: ["found", "opened"],
        options1: ["find", "found", "looked", "search"],
        options2: ["opened", "open", "closed", "closing"],
        image: "https://picsum.photos/id/13/500/250",
    },

    {
        story: "Chapter 3 - The Ghost Message. The ghost _____ friendly and it _____ Sarah a clue.",
        answers: ["was", "gave"],
        options1: ["were", "was", "is", "be"],
        options2: ["give", "gave", "gives", "giving"],
        image: "https://picsum.photos/id/14/500/250",
    },

    {
        story: "Chapter 4 - The Time Machine. Tomorrow Sarah _____ travel through time and she _____ meet a scientist.",
        answers: ["will", "will"],
        options1: ["will", "would", "can", "is"],
        options2: ["will", "would", "can", "is"],
        image: "https://picsum.photos/id/15/500/250",
    },

    {
        story: "Chapter 5 - The Final Choice. Sarah _____ brave and she _____ save the library.",
        answers: ["was", "could"],
        options1: ["was", "were", "is", "be"],
        options2: ["could", "can", "will", "would"],
        image: "https://picsum.photos/id/16/500/250",
    },
];

let currentChapter = 0;
let currentBlank = 0;
let xp = 0;
let selectedAnswers = [];
let storySummary = [];

const story = document.getElementById("story");
const options = document.getElementById("options");
const feedback = document.getElementById("feedback");
const chapterText = document.getElementById("chapter");
const xpText = document.getElementById("xp");
const progressBar = document.getElementById("progressBar");
const sceneImage = document.getElementById("sceneImage");

function loadChapter() {
    currentBlank = 0;
    selectedAnswers = [];

    story.textContent = chapters[currentChapter].story;
    chapterText.textContent = currentChapter + 1;
    sceneImage.src = chapters[currentChapter].image;

    showOptions();
    updateProgress();
}

function showOptions() {
    options.innerHTML = "";

    const currentOptions =
        currentBlank === 0
            ? chapters[currentChapter].options1
            : chapters[currentChapter].options2;

    currentOptions.forEach((option) => {
        const btn = document.createElement("button");

        btn.textContent = option;
        btn.onclick = () => checkAnswer(option);

        options.appendChild(btn);
    });
}

function checkAnswer(choice) {
    const correct = chapters[currentChapter].answers[currentBlank];

    if (choice === correct) {
        xp += 10;
        feedback.textContent = "Correct! Great grammar choice.";
    } else {
        xp += 3;
        feedback.textContent =
            "Not the best choice, but the story continues.";
    }

    xpText.textContent = xp;

    selectedAnswers.push(choice);
    updateStory();

    currentBlank++;

    if (currentBlank < 2) {
        showOptions();
        return;
    }

    storySummary.push(
        `Chapter ${currentChapter + 1}: ${selectedAnswers.join(", ")}`
    );

    currentChapter++;

    if (currentChapter < chapters.length) {
        setTimeout(loadChapter, 1000);
    } else {
        showFinalScreen();
    }
}

function updateProgress() {
    const progress = (currentChapter / chapters.length) * 100;
    progressBar.style.width = progress + "%";
}

function updateStory() {
    let currentStory = chapters[currentChapter].story;

    selectedAnswers.forEach((answer) => {
        currentStory = currentStory.replace("_____", answer);
    });

    story.textContent = currentStory;
}

function showFinalScreen() {
    document.querySelector(".container").innerHTML = `
        <h1>Adventure Completed!</h1>

        <h2>Final XP: ${xp}</h2>

        <h3>Your Story Choices:</h3>

        <p>${storySummary.join("<br><br>")}</p>

        <br>

        <button onclick="location.reload()">
            Play Again
        </button>
    `;
}

loadChapter();
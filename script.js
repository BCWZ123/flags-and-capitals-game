
let countries = [];
let queue = [];
let skippedStack = [];
let currentCountry = null;
let score = 0;
let timer = 0;
let timerInterval;

function startTimer() {

    clearInterval(timerInterval);

    timer = 0;

    document.getElementById("timer").textContent = "00:00";

    timerInterval = setInterval(() => {

        timer++;

        const minutes = Math.floor(timer / 60);
        const seconds = timer % 60;

        document.getElementById("timer").textContent =
            String(minutes).padStart(2, "0") +
            ":" +
            String(seconds).padStart(2, "0");

    }, 1000);

}

function stopTimer() {
    clearInterval(timerInterval);
}


function getSelectedRegions() {

    try {

        const stored = JSON.parse(localStorage.getItem("selectedRegions"));

        if (Array.isArray(stored) && stored.length > 0) {
            return stored;
        }

    } catch (e) {
        // fall through to default below
    }

    return ["All"];

}


fetch("countries.json")
    .then(response => response.json())
    .then(data => {

        const selectedRegions = getSelectedRegions();

        if (selectedRegions.includes("All")) {

            countries = data;

        } else {

            countries = data.filter(country =>
                selectedRegions.includes(country.region)
            );

        }
        document.getElementById("total").textContent = countries.length;
        startGame();

    });




function shuffle(array) {

    for (let i = array.length - 1; i > 0; i--) {

        const j = Math.floor(Math.random() * (i + 1));

        [array[i], array[j]] = [array[j], array[i]];

    }

}



function startGame() {

    // Give every country a status
    countries.forEach(country => {

        country.status = "remaining";

    });

    queue = [...countries];

    shuffle(queue);

    skippedStack = [];

    score = 0;

    document.getElementById("score").textContent = score;

    startTimer();

    nextQuestion();

}




function loadQuestion() {

    document.getElementById("flag").src =
        "flags/" + currentCountry.flag;

    document.getElementById("countryInput").value = "";

    document.getElementById("result").textContent = "";

    document.getElementById("countryInput").focus();

}




function nextQuestion() {

    while (queue.length > 0) {

        currentCountry = queue.shift();

        if (currentCountry.status !== "answered") {

            loadQuestion();

            return;

        }

    }

    // No remaining questions

    if (skippedStack.length > 0) {

        queue = [...skippedStack];

        skippedStack = [];

        shuffle(queue);

        nextQuestion();

        return;

    }

    stopTimer();

    alert(
    "🎉 Congratulations!\n\n" +
    "Time: " + document.getElementById("timer").textContent
    );

    startGame();

}




function checkAnswer() {

    const answer = document
        .getElementById("countryInput")
        .value
        .trim()
        .toLowerCase();

    const correct = currentCountry.country
        .trim()
        .toLowerCase();

    if (answer === correct) {

        currentCountry.status = "answered";

        score++;

        document.getElementById("score").textContent = score;

        document.getElementById("result").textContent =
            "✅ Correct!";

        setTimeout(nextQuestion, 400);

    }

}



function skipQuestion() {

    if (currentCountry.status === "remaining") {

        currentCountry.status = "skipped";

        skippedStack.push(currentCountry);

    }

    nextQuestion();

}




function previousQuestion() {

    if (skippedStack.length === 0) {

        alert("No skipped questions!");

        return;

    }

    // Put current question back into queue if unanswered
    if (currentCountry.status === "remaining") {

        queue.unshift(currentCountry);

    }

    currentCountry = skippedStack.pop();

    currentCountry.status = "remaining";

    loadQuestion();

}



function revealAnswer() {

    document.getElementById("result").textContent =
        "Country: " + currentCountry.country +
        " | Capital: " + currentCountry.capital;

}


document
    .getElementById("countryInput")
    .addEventListener("input", checkAnswer);

document
    .getElementById("skipBtn")
    .addEventListener("click", skipQuestion);

document
    .getElementById("prevBtn")
    .addEventListener("click", previousQuestion);
document
    .getElementById("revealBtn")
    .addEventListener("click", revealAnswer);
document.getElementById("back").addEventListener("click", () => {
    window.location.href = "index.html";
    stopTimer();
    });
let countries = [];
let score = 0;
let inputs = [];
let timer = 0;
let timerInterval;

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

    if(selectedRegions.includes("All")){

        countries = data;

    }else{

        countries = data.filter(country =>
            selectedRegions.includes(country.region)
        );

    }
    document.getElementById("total").textContent = countries.length;
    createList();

    startTimer();

});

function startTimer(){

    timer = 0;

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
function createList(){

    const list = document.getElementById("capitalList");

    countries.forEach(country =>{

        const row = document.createElement("div");
        row.className = "row";

        const label = document.createElement("label");
        label.textContent = country.country;

        const input = document.createElement("input");

        input.addEventListener("input", () => {

            if(input.dataset.correct === "true")
                return;

            if(
                input.value.trim().toLowerCase() ===
                country.capital.trim().toLowerCase()
            ){

                input.classList.add("correct");

                input.dataset.correct = "true";

                input.disabled = true;

                score++;

                document.getElementById("score").textContent = score;

                if(score === countries.length){

                    clearInterval(timerInterval);

                    alert("Congratulations!");

                }

            }

        });
        inputs.push({
            input: input,
            country: country
        });

        row.appendChild(label);
        row.appendChild(input);

        list.appendChild(row);


    });

}
function giveUp(){

     clearInterval(timerInterval);

    inputs.forEach(item =>{

        if(item.input.dataset.correct === "true"){
            return;
        }

        item.input.value = item.country.capital;
        item.input.classList.add("revealed");
        item.input.disabled = true;

    });

}

document.getElementById("backBtn").onclick = () =>{
    window.location.href="index.html";
}
document.getElementById("giveUpBtn")
    .addEventListener("click", giveUp);

document.getElementById("total").textContent = countries.length;
document.getElementById("total").textContent = countries.length;
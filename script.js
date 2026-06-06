const button = document.getElementById("generateBtn");
const notesInput = document.getElementById("notesInput");
const cardsContainer = document.getElementById("cardsContainer");

button.addEventListener("click", () => {

cardsContainer.innerHTML = "";

const text = notesInput.value.trim();

if (text === "") {
alert("Please paste some notes first.");
return;
}

const lines = text
.split("\n")
.filter(line => line.includes(":"));

lines.forEach((line) => {

const parts = line.split(":");

const term = parts[0].trim();
const meaning = parts.slice(1).join(":").trim();

const card = document.createElement("div");
card.classList.add("card");

card.innerHTML = `
<h3>${term}</h3>
<p>${meaning}</p>
`;

cardsContainer.appendChild(card);

});

});
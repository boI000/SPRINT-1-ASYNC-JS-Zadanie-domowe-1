const BASE_API = "https://rickandmortyapi.com/api/character";

const grid = document.getElementById("charactersGrid");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const searchInput = document.getElementById("searchInput");
const radioStatus = document.querySelector(".radio");

let currentPage = 1;
let currentSearch = "";
let currentStatus = "alive";

searchInput.addEventListener("input", () => {
  currentSearch = searchInput.value;
  currentPage = 1;
  fetchCharacters();
});

radioStatus.addEventListener("change", handleStatus);

prevBtn.addEventListener("click", () => {
  if (currentPage > 1) {
    currentPage--;
    fetchCharacters();
  }
});

nextBtn.addEventListener("click", () => {
  currentPage++;
  fetchCharacters();
});

function handleStatus(event) {
  currentStatus = event.target.value;
  currentPage = 1;
  fetchCharacters();
}

function showNoResult() {
  grid.innerHTML = "";

  const resultMessage = document.createElement("p");
  resultMessage.className = "resultMessage";
  resultMessage.textContent =
    "Nie znaleziono postaci spełniających kryteria wyszukiwania.";

  grid.appendChild(resultMessage);
}

async function fetchCharacters() {
  let url = `${BASE_API}?page=${currentPage}`;

  if (currentSearch) {
    url += `&name=${currentSearch}`;
  }

  if (currentStatus) {
    url += `&status=${currentStatus}`;
  }

  try {
    const response = await fetch(url);
    const data = await response.json();

    if (!data.results || data.results.length === 0) {
      showNoResult();
      return;
    }

    if (!response.ok) {
      throw new Error(`Błąd HTTP: ${response.status}`);
    }

    renderCharacters(data.results);
  } catch (error) {
    console.error("Błąd catch");
  }
}

function renderCharacters(characters) {
  grid.innerHTML = "";

  characters.forEach((character) => {
    const card = document.createElement("div");
    card.className = "card";

    const img = document.createElement("img");
    img.className = "img";
    img.src = character.image;

    const charData = document.createElement("div");
    charData.className = "charData";

    const charName = document.createElement("span");
    charName.innerHTML = character.name;

    const status = document.createElement("p");
    status.innerHTML = `Status: ${character.status}`;

    const species = document.createElement("p");
    species.innerHTML = `Gatunek: ${character.species}`;

    charData.append(charName, status, species);
    card.append(img, charData);
    grid.appendChild(card);
  });
}

fetchCharacters();

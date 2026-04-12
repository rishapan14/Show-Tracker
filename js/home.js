const cards = document.querySelectorAll(".card");

function alphabetFilter(letter) {
  cards.forEach(card => {
    const name = card.dataset.name;

    if (letter === "all") {
      card.style.display = "block";
    } else if (name.startsWith(letter)) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });
}

function genreFilter(genre) {
  cards.forEach(card => {
    const cardGenre = card.dataset.genre;

    if (genre === "all") {
      card.style.display = "block";
    } else if (cardGenre === genre) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });
}

document.getElementById("search").addEventListener("keyup", function () {
  const value = this.value.toLowerCase();

  cards.forEach(card => {
    const name = card.dataset.name.toLowerCase();

    if (name.includes(value)) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });
});
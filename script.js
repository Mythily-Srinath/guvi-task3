const emojis = ["🍎","🍌","🍇","🍉","🍒","🍓","🥝","🍍"];
let cards = [...emojis, ...emojis];
let flipped = [];
let matched = [];

const board = document.getElementById("gameBoard");
const restartBtn = document.getElementById("restartBtn");

shuffle();
render();

function shuffle() {
  cards.sort(() => Math.random() - 0.5);
}

function render() {
  board.innerHTML = "";

  cards.forEach((emoji, index) => {
    const card = document.createElement("div");
    card.className = "card";
    card.dataset.index = index;

    card.innerHTML = `
      <div class="inner">
        <div class="front">${emoji}</div>
        <div class="back">❓</div>
      </div>
    `;

    card.addEventListener("click", () => flip(card, emoji));
    board.appendChild(card);
  });
}

function flip(card, emoji) {
  if (flipped.length === 2 || card.classList.contains("matched") || card.classList.contains("flipped")) return;

  card.classList.add("flipped");
  flipped.push({ card, emoji });

  if (flipped.length === 2) {
    setTimeout(checkMatch, 700);
  }
}

function checkMatch() {
  let [first, second] = flipped;

  if (first.emoji === second.emoji) {
    first.card.classList.add("matched");
    second.card.classList.add("matched");
    matched.push(first, second);

    if (matched.length === cards.length) {
      setTimeout(() => alert("🎉 You Won!"), 400);
    }
  } else {
    first.card.classList.remove("flipped");
    second.card.classList.remove("flipped");
  }

  flipped = [];
}

restartBtn.addEventListener("click", () => {
  matched = [];
  flipped = [];
  shuffle();
  render();
});
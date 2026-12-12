const $ = (id) => document.getElementById(id);
const symbols = ["🍎", "🚀", "🐼", "⚽", "🌵", "🎸", "🍕", "🌙"];
let first, locked, moves, matched, pending;

function shuffle(a) {
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function show(card, open) {
  card.classList.toggle("open", open);
  card.textContent = open ? card.dataset.symbol : "";
  card.setAttribute("aria-label", open ? card.dataset.symbol : "Hidden card");
}

function flip(card) {
  if (locked || card.classList.contains("open")) return;
  show(card, true);
  if (!first) { first = card; return; }
  $("moves").textContent = ++moves;
  if (first.dataset.symbol === card.dataset.symbol) {
    first = null;
    if (++matched === symbols.length) $("message").textContent = `You won in ${moves} moves!`;
    return;
  }
  locked = true;
  pending = setTimeout(() => {
    show(first, false);
    show(card, false);
    first = null;
    locked = false;
  }, 800);
}

function newGame() {
  clearTimeout(pending);
  first = null;
  locked = false;
  moves = matched = 0;
  $("moves").textContent = 0;
  $("message").textContent = "";
  $("board").replaceChildren(...shuffle([...symbols, ...symbols]).map((symbol) => {
    const card = document.createElement("button");
    card.className = "card";
    card.dataset.symbol = symbol;
    card.onclick = () => flip(card);
    show(card, false);
    return card;
  }));
}

$("restart").onclick = newGame;
newGame();

const detailPanel = document.querySelector("#book-detail");
const detailCloseBtn = detailPanel.querySelector(".close-btn");
const detailTitle = document.querySelector("#book-title");
const detailBody = document.querySelector("#book-body")

const shelfBtn = document.querySelector(".hitbox-shelf");
const panel = document.querySelector(".panel")
const closeBtn = document.querySelector(".panel button")

const panelBody = document.querySelector("#panel-body");


const books = [
    {title: "The Spy and The Traitor", author: "Ben Macintyre", note: "Currently Reading. Cold-War espionage.", cover:"spy.webp"},
    {title: "The Guns of August", author: "Barbara Tuchman", note: "Next in queue. About how WWI unfolded.", cover:"august.webp"}
]

shelfBtn.addEventListener("click", () => {
    panelBody.innerHTML = books
    .map((book, index) => `
        <div class="book-card" data-index="${index}">
            <img src="covers/${book.cover}" alt="${book.title}">
            <h3>${book.title}</h3>
            <p>${book.author}</p>
        </div>
        `).join("")
    panel.classList.add("is-open")
});

closeBtn.addEventListener("click", () => {
    panel.classList.remove("is-open")
});

panelBody.addEventListener("click", (event) => {
    const card = event.target.closest(".book-card");
    if (!card) {
        return;
    }
    const book = books[card.dataset.index];
    if (!book) return;

    detailTitle.textContent = book.title;
    detailBody.innerHTML = `
    <div class="detail-layout">
        <img src = "covers/${book.cover}" alt="${book.title}">
        <div class="detail-meta">
            <p class="detail-author"> ${book.author}</p>
            <p class="detail-note"> ${book.note} </p>
        </div>
    </div>
    `;

    detailPanel.classList.add("is-open");
});


detailCloseBtn.addEventListener("click", () => {
    detailPanel.classList.remove("is-open");
});

document.addEventListener("keydown", (event) => {
    if (event.key != "Escape") return;
    if (detailPanel.classList.contains("is-open")) {
        detailPanel.classList.remove("is-open");
    } else {
        panel.classList.remove("is-open");
    }
});
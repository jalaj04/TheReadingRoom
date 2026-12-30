const shelfBtn = document.querySelector(".hitbox-shelf");
const panel = document.querySelector(".panel")
const closeBtn = document.querySelector(".panel button")

shelfBtn.addEventListener("click", () => {
    panelBody.innerHTML = books
    .map(book => `
        <div class="book-item">
            <h3>${book.title}</h3>
            <p>${book.author}</p>
            <p>${book.note}</p>
        </div>
        `).join()
    panel.classList.add("is-open")
});

closeBtn.addEventListener("click", () => {
    panel.classList.remove("is-open")
});

const panelBody = document.querySelector("#panel-body");

const books = [
    {title: "The Spy and The Traitor", author: "Ben Macintyre", note: "Currently Reading. Cold-War espionage."},
    {title: "The Guns of August", author: "Barbara Tuchman", note: "Next in queue. About how WWI unfolded."}
]

document.addEventListener("keydown", (event) => {
if ( event.key == "Escape" ) {
    panel.classList.remove("is-open");
}
});
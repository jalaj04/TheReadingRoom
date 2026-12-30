const detailPanel = document.querySelector("#book-detail");
const detailCloseBtn = detailPanel.querySelector(".close-btn");
const detailTitle = document.querySelector("#book-title");
const detailBody = document.querySelector("#book-body")

const shelfBtn = document.querySelector(".hitbox-shelf");
const panel = document.querySelector(".panel")
const closeBtn = document.querySelector(".panel button")

const panelBody = document.querySelector("#panel-body");

const recordBtn = document.querySelector(".hitbox-record");
const panelTitle = document.querySelector(".panel h2");

let activeSession="books";

const books = [
    {title: "The Spy and The Traitor", author: "Ben Macintyre", note: "Currently Reading. Cold-War espionage.", cover:"spy.webp"},
    {title: "The Guns of August", author: "Barbara Tuchman", note: "Next in queue. About how WWI unfolded.", cover:"august.webp"},
    {title: "The Stranger", author: "Albert Camus", note: "Beautiful book. Absurdism at its peak. I had to urgently order Myth of Sisyphus after reading it.", cover:"stranger.webp"},
    {title: "The Myth of Sisyphus", author: "Albert Camus", note: "Natural follow-up after the stranger.", cover:"sisyphus.webp"},
    {title: "The Republic", author: "Plato", note: "Haven't read it but soon... (been saying it for months)", cover:"republic.webp"},
    {title: "The Iliad", author: "Homer", note: "Ancient Greek epic. Love it.", cover:"iliad.webp"},
    {title: "The Odyssey", author: "Homer", note: "Read it after watching the movie. Another epic.", cover:"odyssey.webp"},
    {title: "The Symposium", author: "Plato", note: "Yet to be read.", cover:"symposium.webp"},
    {title: "The Last Days of Socrates", author: "Plato", note: "Yet to be read.", cover:"socrates.webp"},
    {title: "The Nicomachean Ethics", author: "Aristotle", note: "To be read after the Republic, so yeah...", cover:"ethics.webp"},
    {title: "The Death of Ivan Ilyich", author: "Leo Tolstoy", note: "Yet to be read.", cover:"ivan.webp"},
    {title: "Meditations", author: "Marcus Aurelius", note: "This book has shaped me in many ways.", cover:"meditations.webp"},
    {title: "Chip War", author: "Chris Miller", note: "So sadly, but yet to be read.", cover:"chip.webp"},
    {title: "Ordinary Men", author: "Christpher Browning", note: "Order with the other two about wars. Yet to be read.", cover:"men.webp"},
    {title: "American Kingpin", author: "Nick Bilton", note: "How could I miss reading this?", cover:"kingpin.webp"},
    {title: "Autobiography of a Yogi", author: "Paramhansa Yogananda", note: "I heard it was Steve Jobs' favourite book.", cover:"yogi.webp"},
    {title: "Liar's Poker", author: "Michael Lewis", note: "Feels like standing at Solomon Brothers.", cover:"poker.webp"},
    {title: "Mythos", author: "Stephen Fry", note: "I ordered so I could understand the Greek philosophy books better.", cover:"mythos.webp"},
    {title: "The Silk Roads", author: "Peter Frankopan", note: "Just the history at just the time I wanted to read.", cover:"roads.webp"},
    {title: "Contact", author: "Carl Sagan", note: "Honestly I don't like reading fiction so it's just sitting at my shelf for so long", cover:"contact.webp"},
    {title: "Essays", author: "George Orwell", note: "I wanted to start writing and no better resource for ideas.", cover:"essays.webp"},
    {title: "In Cold Blood", author: "Truman Capote", note: "I don't even know what drove me to buy it and why it's on my shelf. But will read it someday.", cover:"blood.webp"},
    {title: "Thinking, Fast and Slow", author: "Daniel Kahneman", note: "I found it from I don't know where.", cover:"slow.webp"},
    {title: "Flash Boys", author: "Michael Lewis", note: "Yet to be read.", cover:"flash.webp"},
    {title: "Why We Sleep?", author: "Matt Walker", note: "Yet to be read.", cover:"sleep.webp"},
    {title: "Freakonomics", author: "Levitt and Dubner", note: "Something like fun facts.", cover:"freakonomics.webp"},
    {title: "What do you care what other people think?", author: "Richard Feynman", note: "Love his stories. What a curious and funny guy.", cover:"richard.webp"},
    {title: "The Alchemist", author: "Paulo Coelho", note: "Honestly, who doesn't have it?", cover:"alchemist.webp"},
    {title: "Jerusalem", author: "Simon Montefiore", note: "Bought it after watching Kingdom of Heaven. Haven't read it yet; the length of it scares me.", cover:"jerusalem.webp"},
    {title: "The Diary of a Young Girl", author: "Anne Frank", note: "Got it as a birthday present years ago. Read halfway through.", cover:"diary.webp"},
    {title: "The Great Indian Novel", author: "Shahi Tharoor", note: "Been wanting to read it for so long but considering the length, it'll take time.", cover:"novel.webp"},
    {title: "Atomic Habits", author: "James Clear", note: "Who hasn't read that?", cover:"habits.webp"},
    {title: "Read Write Own", author: "Chris Dixon", note: "About the new era of internet. Tried to start it several times.", cover:"rwo.webp"},
    {title: "JFK's Forgotten Crisis", author: "Bruce Reidel", note: "Found it at a sale in a mall.", cover:"jfk.webp"}
]

const records = [
    {title: "The Mountain", artist: "Gorillaz", cover:"mountain.webp", genre: "Rock", type: "Album", note: "It's something close to home."},
    {title: "The Dark Side of The Moon", artist: "Pink Floyd", cover:"dsotm.webp", genre: "Rock", type: "Album", note: "All time favourite album. Not a single weak track."},
    {title: "American Idiot", artist: "Green Day", cover:"idiot.webp", genre: "Rock", type: "Album", note: "I listened to it very recently and instantly fell in love."},
    {title: "Currents", artist: "Tame Impala", cover:"currents.webp", genre: "Pop-Rock", type: "Album", note: "Again, unskippable tracks but some are underrated."},
    {title: "This Old Dog", artist: "Mac DeMarco", cover:"dog.webp", genre: "Pop-Rock", type: "Album", note: "Something different."},
    {title: "AM", artist: "Arctic Monkeys", cover:"am.webp", genre: "Rock", type: "Album", note: "Probably my most heard album of all time."},
    {title: "Some Nights", artist: "fun.", cover:"fun.webp", genre: "Pop-Rock", type: "Album", note: "Underrated artist, I think."},
    {title: "Graduation", artist: "Kanye West", cover:"graduation.webp", genre: "Pop-Rap", type: "Album", note: "No explanation required."},
    {title: "Yeezus", artist: "Kanye West", cover:"yeezus.webp", genre: "Pop-Rap", type: "Album", note: "I haven't got anything to say."},
    {title: "Oracular Spectacular", artist: "MGMT", cover:"mgmt.webp", genre: "Pop", type: "Album", note: "One of the favourites. These guys are awesome."},
    {title: "Wish You Were Here", artist: "Pink Floyd", cover:"pink.webp", genre: "Rock", type: "Album", note: "Pink Flyod again. Love this album."},
    {title: "The Art of Loving", artist: "Olivia Dean", cover:"olivia.webp", genre: "Soul", type: "Album", note: "Recent experience."},
    {title: "Dua Lipa (Deluxe)", artist: "Dua Lipa", cover:"dua.webp", genre: "Pop", type: "Album", note: "Can't count her out uk..."},
    {title: "Hurry Up, We're Dreaming", artist: "M83", cover:"m83.webp", genre: "Pop", type: "Album", note: "LEGENDARY."},
    {title: "Jack Ü", artist: "Skrillex, Diplo", cover:"jacku.webp", genre: "Electronic", type: "Album", note: "One of the best duos ever."},
    {title: "This is a Long Drive for Someone with Nothing to Think About", artist: "Modest Mouse", cover:"modest.webp", genre: "Rock", type: "Album", note: "Something close to me. Takes me back in time."},
    {title: "Magical Mystery Tour", artist: "The Beatles", cover:"beatles.webp", genre: "Rock", type: "Album", note: "I don't listen to it that much but still a pretty good album."}
]

shelfBtn.addEventListener("click", () => {
    activeSession = "books";
    panelTitle.textContent = "Bookshelf";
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

recordBtn.addEventListener("click", () => {
    activeSession = "records";
    panelTitle.textContent = "Record Player";
    panelBody.innerHTML = records
        .map((record, index) => `
            <div class="media-card" data-index="${index}">
                <img src="covers/${record.cover}" alt="${record.title}">
                <h3> ${record.title} </h3>
                <p> ${record.artist} </p>
            </div>
        `).join("");
    panel.classList.add("is-open");
})

closeBtn.addEventListener("click", () => {
    panel.classList.remove("is-open")
});


panelBody.addEventListener("click", (event) => {
    const card = event.target.closest(".media-card, .book-card");
    if (!card) return;
    
    const items = activeSession === "records" ? records : books;
    const item = items[card.dataset.index];
    if (!item) return;

    const creator = item.artist ?? item.author;

    const metaLine = item.note ?? [item.genre, item.type].filter(Boolean).join(" · ");

    detailTitle.textContent = item.title;
    detailBody.classList.toggle("is-record", activeSession === "records");
    detailBody.innerHTML = `
    <div class="detail-layout">
        <img src = "covers/${item.cover}" alt="${item.title}">
        <div class="detail-meta">
            <p class="detail-author"> ${creator}</p>
            <p class="detail-note"> ${metaLine} </p>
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
const movies = [
    { title: "Legally Blonde", year: 2001, type: "movie", rating: 4.1, favorite: false, recent: false },
    { title: "The Woman King", year: 2022, type: "movie", rating: 4.8, favorite: false, recent: false },
    { title: "The Hunger Games", year: 2012, type: "movie", rating: 4.7, favorite: false, recent: false },
    { title: "Barbie", year: 2023, type: "movie", rating: 4.1, favorite: false, recent: false },
    { title: "Enola Holmes", year: 2020, type: "movie", rating: 3.8, favorite: false, recent: false },
    { title: "One Day", year: 2024, type: "show", rating: 4.4, favorite: true, recent: true },
    { title: "Breaking Bad", year: 2008, type: "show", rating: 5.0, favorite: true, recent: false },
    { title: "The Hunting Wives", year: 2025, type: "show", rating: 4.9, favorite: false, recent: true },
    { title: "The Altruists", year: 2026, type: "show", rating: 4.1, favorite: false, recent: true },
    { title: "Crazy Rich Asians", year: 2018, type: "movie", rating: 2.1, favorite: false, recent: true },
    { title: "The Notebook", year: 2004, type: "movie", rating: 4.0, favorite: false, recent: false },
    { title: "Me Before You", year: 2016, type: "movie", rating: 4.3, favorite: false, recent: false },
    { title: "The Fault in Our Stars", year: 2014, type: "movie", rating: 3.7, favorite: false, recent: false },
    { title: "Titanic", year: 1997, type: "movie", rating: 4.3, favorite: false, recent: false },
    { title: "10 Things I Hate About You", year: 1999, type: "movie", rating: 3.6, favorite: false, recent: false },
    { title: "The Kissing Booth", year: 2018, type: "movie", rating: 2.1, favorite: false, recent: false },
    { title: "The Devil Wears Prada", year: 2006, type: "movie", rating: 3.7, favorite: false, recent: false },
    { title: "Little Women", year: 2019, type: "movie", rating: 4.4, favorite: false, recent: false },
    { title: "Cruella", year: 2021, type: "movie", rating: 3.9, favorite: false, recent: false },
    { title: "Divergent", year: 2014, type: "movie", rating: 4.1, favorite: false, recent: false },
    { title: "The Maze Runner", year: 2014, type: "movie", rating: 3.9, favorite: false, recent: false },
    { title: "Twilight", year: 2008, type: "movie", rating: 4.8, favorite: false, recent: false },
    { title: "Pirates of the Caribbean: The Curse of the Black Pearl", year: 2003, type: "movie", rating: 4.0, favorite: false, recent: false },
    { title: "Jumanji: Welcome to the Jungle", year: 2017, type: "movie", rating: 3.6, favorite: false, recent: false },
    { title: "Home Alone", year: 1990, type: "movie", rating: 3.8, favorite: false, recent: false },
    { title: "White Chicks", year: 2004, type: "movie", rating: 4.1, favorite: false, recent: false },
    { title: "Frozen", year: 2013, type: "movie", rating: null, favorite: false, recent: false },
    { title: "Gone Girl", year: 2014, type: "movie", rating: 4.2, favorite: false, recent: false },
    { title: "Now You See Me", year: 2013, type: "movie", rating: 4.0, favorite: false, recent: false },
    { title: "After", year: 2019, type: "movie", rating: 4.3, favorite: false, recent: false },
    { title: "A Quiet Place", year: 2018, type: "movie", rating: 3.9, favorite: false, recent: false },
    { title: "Bird Box", year: 2018, type: "movie", rating: 3.9, favorite: false, recent: false },
    { title: "Final Destination", year: 2000, type: "movie", rating: 2.1, favorite: false, recent: false },
    { title: "Jennifer's Body", year: 2009, type: "movie", rating: 3.6, favorite: false, recent: false },
    { title: "Zootopia", year: 2016, type: "movie", rating: null, favorite: false, recent: false },
    { title: "Minions", year: 2015, type: "movie", rating: null, favorite: false, recent: false },
    { title: "Finding Nemo", year: 2003, type: "movie", rating: 4.2, favorite: false, recent: false },
    { title: "Ratatouille", year: 2007, type: "movie", rating: 4.5, favorite: false, recent: false },
    { title: "Corpse Bride", year: 2005, type: "movie", rating: 4.1, favorite: false, recent: false },
    { title: "The Age of Adaline", year: 2015, type: "movie", rating: 4.4, favorite: false, recent: false },
    { title: "The Twilight Saga: New Moon", year: 2009, type: "movie", rating: 3.2, favorite: false, recent: false },
    { title: "The Hunger Games: Catching Fire", year: 2013, type: "movie", rating: 4.0, favorite: false, recent: false },
    { title: "Gladiator II", year: 2024, type: "movie", rating: 3.8, favorite: false, recent: true },
    { title: "Up", year: 2009, type: "movie", rating: 4.5, favorite: false, recent: false },
    { title: "WALL-E", year: 2008, type: "movie", rating: 4.6, favorite: false, recent: false },
    { title: "The Platform", year: 2019, type: "movie", rating: 4.1, favorite: false, recent: false },
    { title: "I Am Legend", year: 2007, type: "movie", rating: 3.8, favorite: false, recent: false },
    { title: "World War Z", year: 2013, type: "movie", rating: 3.5, favorite: false, recent: false },
    { title: "The Day After Tomorrow", year: 2004, type: "movie", rating: null, favorite: false, recent: false },
    { title: "Love and Monsters", year: 2020, type: "movie", rating: 3.1, favorite: false, recent: false },
    { title: "Don't Look Up", year: 2021, type: "movie", rating: 3.9, favorite: false, recent: false },
    { title: "The Hunger Games: Mockingjay – Part 1", year: 2014, type: "movie", rating: 4.1, favorite: false, recent: false },
    { title: "The Hunger Games: Mockingjay – Part 2", year: 2015, type: "movie", rating: 4.0, favorite: false, recent: false },
    { title: "Maze Runner: The Scorch Trials", year: 2015, type: "movie", rating: 3.8, favorite: false, recent: false },
    { title: "Maze Runner: The Death Cure", year: 2018, type: "movie", rating: 3.6, favorite: false, recent: false },
    { title: "Divergent: Insurgent", year: 2015, type: "movie", rating: 3.9, favorite: false, recent: false },
    { title: "Divergent: Allegiant", year: 2016, type: "movie", rating: 3.9, favorite: false, recent: false },
    { title: "The Twilight Saga: Eclipse", year: 2010, type: "movie", rating: null, favorite: false, recent: false },
    { title: "The Twilight Saga: Breaking Dawn – Part 1", year: 2011, type: "movie", rating: null, favorite: false, recent: false },
    { title: "The Twilight Saga: Breaking Dawn – Part 2", year: 2012, type: "movie", rating: null, favorite: false, recent: false },
    { title: "Train to Busan", year: 2016, type: "movie", rating: null, favorite: false, recent: false },
    { title: "#Alive", year: 2020, type: "movie", rating: 3.6, favorite: false, recent: false },
    { title: "The Lion King", year: 1994, type: "movie", rating: 4.0, favorite: false, recent: false },
    { title: "How to Train Your Dragon", year: 2010, type: "movie", rating: 4.1, favorite: false, recent: false },
    { title: "Kung Fu Panda", year: 2008, type: "movie", rating: 4.2, favorite: false, recent: false },
    { title: "Madagascar", year: 2005, type: "movie", rating: null, favorite: false, recent: false },
    { title: "Ice Age", year: 2002, type: "movie", rating: null, favorite: false, recent: false },
    { title: "The Vow", year: 2012, type: "movie", rating: 5.0, favorite: true, recent: false },
    { title: "Interstellar", year: 2014, type: "movie", rating: 4.3, favorite: false, recent: false },
    { title: "The Martian", year: 2015, type: "movie", rating: 3.9, favorite: false, recent: false },
    { title: "Passengers", year: 2016, type: "movie", rating: null, favorite: false, recent: false },
    { title: "Snowpiercer", year: 2013, type: "movie", rating: 3.9, favorite: false, recent: false },
    { title: "Dune", year: 2021, type: "movie", rating: 3.9, favorite: false, recent: true },
    { title: "The Adam Project", year: 2022, type: "movie", rating: null, favorite: false, recent: false },
    { title: "The 100", year: null, type: "show", rating: 4.3, favorite: false, recent: false },
    { title: "Jurassic Park", year: 1993, type: "movie", rating: null, favorite: false, recent: false },
    { title: "Jurassic World", year: 2015, type: "movie", rating: null, favorite: false, recent: false },
    { title: "Your Name", year: 2016, type: "movie", rating: null, favorite: false, recent: false },
    { title: "Leave the World Behind", year: 2023, type: "movie", rating: null, favorite: false, recent: false },
    { title: "Coco", year: 2017, type: "movie", rating: 4.0, favorite: true, recent: false },
    { title: "Toy Story", year: 1995, type: "movie", rating: null, favorite: false, recent: false },
    { title: "Toy Story 2", year: 1999, type: "movie", rating: null, favorite: false, recent: false },
    { title: "Cars", year: 2006, type: "movie", rating: null, favorite: false, recent: false },
    { title: "Just Breathe", year: null, type: "movie", genre: "thriller", rating: 2.0, favorite: false, recent: true },
    { title: "Man on Fire", year: null, type: "show", rating: 4.4, favorite: true, recent: true }
];

// app.js — all the page logic. The `movies` array lives in script.js.

const movieTrack = document.querySelector("#movie-track");
const searchInput = document.querySelector("#search-input");
const searchButton = document.querySelector("#search-btn");
const resultsPanel = document.querySelector("#results-panel");
const resultsList = document.querySelector("#results-list");
const resultsCount = document.querySelector("#results-count");
const resultsMessage = document.querySelector("#results-message");
const mediaButtons = document.querySelectorAll(".media-btn");

let activeType = null; // null = all, "movie" or "show"

/* ---------- helpers ---------- */

function ratingText(movie) {
    return movie.rating === null ? "Not rated yet" : `★ ${movie.rating}/5`;
}

function makeEl(tag, className, text) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (text !== undefined) el.textContent = text;
    return el;
}

/* ---------- recently watched carousel ---------- */

function renderFavorites() {
    movies.filter(m => m.favorite).forEach(movie => {
        const card = makeEl("div", "movie-card");

        const poster = makeEl("div", "movie-poster-placeholder");
        poster.appendChild(makeEl("h3", "", movie.title));
        applyPoster(movie, poster);

        const info = makeEl("div", "movie-card-info");
        const details = [movie.type.toUpperCase(), movie.year, movie.genre?.toUpperCase()]
            .filter(Boolean).join(" · ");
        info.append(makeEl("p", "movie-meta", details));
        if (movie.rating !== null) info.append(makeEl("p", "movie-rating", ratingText(movie)));

        card.append(poster, info);
        movieTrack.appendChild(card);

    });
}

function scrollCarousel(direction) {
    const card = movieTrack.querySelector(".movie-card");
    const step = card ? card.offsetWidth + 22 : 240;
    movieTrack.scrollBy({ left: direction * step, behavior: "smooth" });
}

document.querySelector("#prev-btn").addEventListener("click", () => scrollCarousel(-1));
document.querySelector("#next-btn").addEventListener("click", () => scrollCarousel(1));

/* ---------- results ---------- */

function showResults(list, message) {
    resultsMessage.textContent = message || "";
    resultsPanel.classList.add("is-visible");
    resultsCount.hidden = false;
    resultsCount.textContent = `${list.length} ${list.length === 1 ? "RESULT" : "RESULTS"}`;
    resultsList.replaceChildren();

    if (list.length === 0) {
        resultsList.appendChild(makeEl("p", "no-results", "No results found."));
        return;
    }

    list.forEach((movie, index) => {
        const card = makeEl("div", "result-card");
        const poster = makeEl("div", "result-poster", String(index + 1).padStart(2, "0"));
        applyPoster(movie, poster);

        const info = makeEl("div", "result-info");
        info.append(
            makeEl("span", "result-type", `${movie.type.toUpperCase()}${movie.year ? " · " + movie.year : ""}`),
            makeEl("h3", "", movie.title),
            makeEl("p", "", ratingText(movie)),
            makeEl("span", "result-status in-library", movie.favorite ? "♥ Favorite" : "In your library")
        );

        card.append(poster, info);
        resultsList.appendChild(card);
    });

    document.querySelector("#third-section").scrollIntoView({ behavior: "smooth" });
}

function hideResults() {
    resultsPanel.classList.remove("is-visible");
    resultsCount.hidden = true;
    resultsMessage.textContent = "";
}

function searchLibrary() {
    const query = searchInput.value.trim().toLowerCase();

    if (!query && !activeType) {
        hideResults();
        return;
    }

    const matches = movies.filter(m =>
        m.title.toLowerCase().includes(query) && (!activeType || m.type === activeType)
    );

    const label = activeType ? (activeType === "movie" ? "movies" : "shows") : "everything";
    showResults(matches, query ? `Searching ${label} for "${searchInput.value.trim()}"` : `All ${label}`);
}

searchButton.addEventListener("click", searchLibrary);
searchInput.addEventListener("keydown", e => { if (e.key === "Enter") searchLibrary(); });

/* ---------- Shows / Movies filter ---------- */

mediaButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        const type = btn.dataset.type;
        activeType = activeType === type ? null : type; // click again to turn off
        mediaButtons.forEach(b => b.classList.toggle("active", b.dataset.type === activeType));
        searchLibrary();
    });
});

/* ---------- Suggest + Rate forms (popup) ---------- */

// 1) Make a free form at formspree.io, then paste your form link here:
const FORM_ENDPOINT = "https://formspree.io/f/mwlbljwz";

const dialog = document.querySelector("#feedback-dialog");
const form = document.querySelector("#feedback-form");
const formStatus = document.querySelector("#form-status");
const submitBtn = document.querySelector("#form-submit");
const starButtons = document.querySelectorAll(".star-btn");
let formMode = "suggest";
let chosenRating = 0;

function paintStars() {
    starButtons.forEach(btn => {
        const on = Number(btn.dataset.value) <= chosenRating;
        btn.classList.toggle("on", on);
        btn.setAttribute("aria-checked", Number(btn.dataset.value) === chosenRating);
    });
}

function openForm(mode) {
    formMode = mode;
    form.reset();
    chosenRating = 0;
    paintStars();
    formStatus.textContent = "";
    submitBtn.disabled = false;
    form.querySelector("#dialog-title").textContent =
        mode === "suggest" ? "Recommend me something" : "Rate my taste";
    form.querySelector("#dialog-hint").textContent =
        mode === "suggest" ? "Tell me a movie or show I should watch." : "How good is my taste? Be honest.";
    form.querySelector("#suggest-fields").hidden = mode !== "suggest";
    form.querySelector("#rate-fields").hidden = mode !== "rate";
    form.querySelector("#suggest-title").required = mode === "suggest";
    form.querySelector("#message-label").textContent =
        mode === "suggest" ? "Why should I watch it? (optional)" : "Why? (optional)";
    dialog.showModal();
}

document.querySelector("#recommend-btn").addEventListener("click", () => openForm("suggest"));
document.querySelector("#rate-taste-btn").addEventListener("click", () => openForm("rate"));
document.querySelector("#dialog-close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", e => { if (e.target === dialog) dialog.close(); }); // click outside

starButtons.forEach(btn => btn.addEventListener("click", () => {
    chosenRating = Number(btn.dataset.value);
    paintStars();
    formStatus.textContent = "";
}));

form.addEventListener("submit", async e => {
    e.preventDefault();

    if (formMode === "rate" && chosenRating === 0) {
        formStatus.textContent = "Please pick a star rating first.";
        return;
    }
    if (FORM_ENDPOINT.includes("YOUR_FORM_ID")) {
        formStatus.textContent = "The form isn't connected yet.";
        return;
    }

    const data = new FormData(form);
    data.set("type", formMode === "suggest" ? "Recommendation" : "Taste rating");
    if (formMode === "rate") data.set("stars", `${chosenRating}/5`);
    data.set("_subject", `Movie library: ${formMode === "suggest" ? "new recommendation" : "new taste rating"}`);

    submitBtn.disabled = true;
    formStatus.textContent = "Sending...";
    try {
        const res = await fetch(FORM_ENDPOINT, {
            method: "POST",
            body: data,
            headers: { Accept: "application/json" }
        });
        if (!res.ok) throw new Error("bad response");
        formStatus.textContent = "Thank you! Sent ♥";
        setTimeout(() => dialog.close(), 1500);
    } catch {
        formStatus.textContent = "Something went wrong. Please try again.";
        submitBtn.disabled = false;
    }
});

const TMDB_KEY = "33342fcd18c339b0221ec3dfe02fa4aa";
const IMG_BASE = "https://image.tmdb.org/t/p/w342";

async function getPoster(movie) {
    const cacheKey = `poster:${movie.title}:${movie.year}`;
    const cached = localStorage.getItem(cacheKey);
    if (cached !== null) return cached; // "" means TMDB had no poster

    const kind = movie.type === "show" ? "tv" : "movie";
    const yearField = kind === "tv" ? "first_air_date_year" : "year";
    const yearPart = movie.year ? `&${yearField}=${movie.year}` : "";
    const url = `https://api.themoviedb.org/3/search/${kind}?api_key=${TMDB_KEY}&query=${encodeURIComponent(movie.title)}${yearPart}`;

    try {
        const res = await fetch(url);
        const data = await res.json();
        const path = data.results?.[0]?.poster_path;
        const full = path ? IMG_BASE + path : "";
        localStorage.setItem(cacheKey, full); // remember it, so each poster is only fetched once
        return full;
    } catch {
        return ""; // offline or blocked: keep the placeholder
    }
}

async function applyPoster(movie, el) {
    const url = movie.poster || await getPoster(movie);
    if (!url) return;
    el.replaceChildren();
    el.style.backgroundImage = `url("${url}")`;
    el.setAttribute("role", "img");
    el.setAttribute("aria-label", `${movie.title} poster`);
}
renderFavorites();
 
// ======================================
// STREAMFLIX - JAVASCRIPT
// ======================================


// 1. WATCH NOW AND WATCH LIVE BUTTONS

document.querySelectorAll(".watch-btn").forEach(function(button) {

    button.addEventListener("click", function() {

        if (button.textContent.includes("Live")) {

            alert("Welcome to StreamFlix Live Sports!");

        } else {

            alert("Welcome to StreamFlix! Your movie is ready to watch.");

        }

    });

});


// 2. MY LIST BUTTON

document.querySelectorAll(".list-btn").forEach(function(button) {

    button.addEventListener("click", function() {

        alert("❤️ Added to My List!");

    });

});


// 3. SEARCH BUTTON

document.querySelectorAll(".search-btn").forEach(function(button) {

    button.addEventListener("click", function() {

        const movie = prompt("🔍 What do you want to watch?");

        if (!movie || !movie.trim()) {
            return;
        }

        const searchName = movie.trim().toLowerCase();

        const movieCards = document.querySelectorAll(".movie-card");

        let found = false;

        movieCards.forEach(function(card) {

            const movieName = card.querySelector("h3");

            if (movieName) {

                const matches = movieName.textContent
                    .toLowerCase()
                    .includes(searchName);

                card.style.display = matches ? "" : "none";

                if (matches) {
                    found = true;
                }

            }

        });

        if (movieCards.length === 0 || !found) {

            alert("Sorry! No matching movie found.");

        }

    });

});


// 4. MOVIE CATEGORY FILTERING

const categoryButtons = document.querySelectorAll(".category");

const movieCards = document.querySelectorAll(
    ".movie-grid .movie-card"
);

const noResults = document.querySelector(".no-results");


categoryButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        // Remove active class from all categories

        categoryButtons.forEach(function(btn) {

            btn.classList.remove("active");

        });


        // Add active class to selected category

        button.classList.add("active");


        const selectedCategory = button.dataset.category;

        let visibleMovies = 0;


        // Filter movies

        movieCards.forEach(function(card) {

            const movieCategory = card.dataset.category;

            if (
                selectedCategory === "All" ||
                movieCategory === selectedCategory
            ) {

                card.style.display = "";

                visibleMovies++;

            } else {

                card.style.display = "none";

            }

        });


        // Show message if no movies are available

        if (noResults) {

            noResults.style.display =
                visibleMovies === 0 ? "block" : "none";

        }

    });

});


// 5. INDIVIDUAL MOVIE WATCH BUTTONS

document.querySelectorAll(".movie-watch").forEach(function(button) {

    button.addEventListener("click", function() {

        const movieCard = button.closest(".movie-card");

        const movieName = movieCard.querySelector("h3").textContent;

        alert("🎬 You selected: " + movieName);

    });

});

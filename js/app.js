// ===================================
// MAIN APPLICATION JAVASCRIPT
// ===================================

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function () {
    initializeApp();
});

/**
 * Initialize the application
 * Sets up all interactive features and renders movie rows
 */
function initializeApp() {
    setupHeaderScrollEffect();
    renderMovieRows();
    setupSmoothScrolling();
}

/**
 * Header scroll effect - makes header opaque when scrolling
 */
function setupHeaderScrollEffect() {
    const header = document.getElementById('header');

    window.addEventListener('scroll', function () {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
}

/**
 * Render all movie rows dynamically
 */
function renderMovieRows() {
    const container = document.getElementById('movieRowsContainer');

    // Define the categories to display
    const categories = [
        { title: 'Trending Now', data: movieData.trending, large: true },
        { title: 'Action & Adventure', data: movieData.action, large: false },
        { title: 'Comedy', data: movieData.comedy, large: false },
        { title: 'Horror', data: movieData.horror, large: false },
        { title: 'Romance', data: movieData.romance, large: false },
        { title: 'Documentaries', data: movieData.documentaries, large: false }
    ];

    // Create HTML for each category
    categories.forEach(category => {
        const rowHTML = createMovieRow(category.title, category.data, category.large);
        container.innerHTML += rowHTML;
    });
}

/**
 * Create HTML for a movie row
 * @param {string} title - Category title
 * @param {Array} movies - Array of movie objects
 * @param {boolean} large - Whether to use large card variant
 * @returns {string} HTML string for the movie row
 */
function createMovieRow(title, movies, large = false) {
    const cardsHTML = movies.map(movie => createMovieCard(movie, large)).join('');

    return `
        <div class="movie-row">
            <h3 class="movie-row-title">${title}</h3>
            <div class="movie-cards">
                ${cardsHTML}
            </div>
        </div>
    `;
}

/**
 * Create HTML for a single movie card
 * @param {Object} movie - Movie object with title, description, image
 * @param {boolean} large - Whether to use large card variant
 * @returns {string} HTML string for the movie card
 */
function createMovieCard(movie, large = false) {
    const sizeClass = large ? 'large' : '';

    return `
        <div class="movie-card ${sizeClass}" data-id="${movie.id}">
            <img src="${movie.image}" alt="${movie.title}" onerror="this.src='data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 250 140%22><rect fill=%22%232F2F2F%22 width=%22250%22 height=%22140%22/><text x=%2250%25%22 y=%2250%25%22 dominant-baseline=%22middle%22 text-anchor=%22middle%22 fill=%22%23808080%22 font-family=%22Arial%22 font-size=%2214%22>${movie.title}</text></svg>'">
            <div class="movie-card-overlay">
                <h4 class="movie-card-title">${movie.title}</h4>
                <p class="movie-card-description">${movie.description}</p>
            </div>
        </div>
    `;
}

/**
 * Setup smooth scrolling for movie rows
 * Allows horizontal scrolling with mouse wheel
 */
function setupSmoothScrolling() {
    const movieCardContainers = document.querySelectorAll('.movie-cards');

    movieCardContainers.forEach(container => {
        // Enable horizontal scroll with mouse wheel
        container.addEventListener('wheel', function (e) {
            if (e.deltaY !== 0) {
                e.preventDefault();
                container.scrollLeft += e.deltaY;
            }
        });
    });
}

/**
 * Utility function to generate placeholder images
 * This creates SVG placeholders when actual images fail to load
 */
function generatePlaceholderImage(title, width = 250, height = 140) {
    return `data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}">
        <rect fill="%232F2F2F" width="${width}" height="${height}"/>
        <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="%23808080" font-family="Arial" font-size="14">${title}</text>
    </svg>`;
}

// ===================================
// ADDITIONAL INTERACTIVE FEATURES
// ===================================

/**
 * Add click handlers for movie cards (optional enhancement)
 */
document.addEventListener('click', function (e) {
    if (e.target.closest('.movie-card')) {
        const card = e.target.closest('.movie-card');
        const movieId = card.dataset.id;
        console.log('Movie clicked:', movieId);
        // Here you could add modal popup or navigation to movie details
    }
});

/**
 * Add keyboard navigation for accessibility
 */
document.addEventListener('keydown', function (e) {
    const focusedCard = document.activeElement;

    if (focusedCard.classList.contains('movie-card')) {
        const container = focusedCard.parentElement;

        if (e.key === 'ArrowRight') {
            const nextCard = focusedCard.nextElementSibling;
            if (nextCard) {
                nextCard.focus();
                nextCard.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
            }
        } else if (e.key === 'ArrowLeft') {
            const prevCard = focusedCard.previousElementSibling;
            if (prevCard) {
                prevCard.focus();
                prevCard.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
            }
        }
    }
});

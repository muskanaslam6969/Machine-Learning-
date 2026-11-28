
const searchInput = document.getElementById('searchInput');
const categoryFilter = document.getElementById('categoryFilter');
const termCards = document.querySelectorAll('.term-card');
const emptyMessage = document.getElementById('emptyMessage');

// Function to search and filter ML terms
function filterTerms() {
    const searchText = searchInput.value.toLowerCase().trim();
    const selectedCategory = categoryFilter.value;

    let visibleCount = 0;

    termCards.forEach(function(card) {
        const cardText = card.textContent.toLowerCase();
        const cardCategory = card.dataset.category;

        const matchesSearch = cardText.includes(searchText);

        const matchesCategory =
            selectedCategory === 'all' ||
            cardCategory === selectedCategory;

        if (matchesSearch && matchesCategory) {
            card.hidden = false;
            visibleCount++;
        } else {
            card.hidden = true;
        }
    });

    // Show message if no terms are found
    if (visibleCount === 0) {
        emptyMessage.hidden = false;
    } else {
        emptyMessage.hidden = true;
    }
}

// Search when the user types
searchInput.addEventListener('input', filterTerms);

// Filter when the category changes
categoryFilter.addEventListener('change', filterTerms);

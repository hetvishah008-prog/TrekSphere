
document.addEventListener("DOMContentLoaded", function () {

    const reviewForm = document.getElementById("reviewForm");
    const reviewsContainer = document.getElementById("reviewsContainer");

    const storageKey = "treksphereReviews";

    function getReviews() {
        try {
            return JSON.parse(localStorage.getItem(storageKey) || "[]");
        } catch (error) {
            return [];
        }
    }

    function displayReviews() {
        const reviews = getReviews();

        reviewsContainer.innerHTML = "";

        if (reviews.length === 0) {
            reviewsContainer.innerHTML =
                '<p class="no-reviews">No reviews yet. Be the first to share your experience!</p>';
            return;
        }

        reviews.slice().reverse().forEach(function (review) {
            const card = document.createElement("div");
            card.className = "review-card";

            const name = document.createElement("h3");
            name.textContent = review.name;

            const stars = document.createElement("div");
            stars.className = "review-stars";
            stars.textContent = "★".repeat(review.rating) +
                "☆".repeat(5 - review.rating);

            const comment = document.createElement("p");
            comment.textContent = review.comment;

            card.append(name, stars, comment);
            reviewsContainer.appendChild(card);
        });
    }

    reviewForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = document.getElementById("reviewName").value.trim();
        const rating = Number(document.getElementById("reviewRating").value);
        const comment = document.getElementById("reviewComment").value.trim();

        if (!name || !comment || !Number.isInteger(rating) ||
            rating < 1 || rating > 5) {
            alert("Please complete all review fields.");
            return;
        }

        const reviews = getReviews();

        reviews.push({
            name: name,
            rating: rating,
            comment: comment,
            date: new Date().toLocaleDateString()
        });

        localStorage.setItem(storageKey, JSON.stringify(reviews));

        reviewForm.reset();
        displayReviews();

        alert("Thank you for sharing your TrekSphere experience!");
    });

    displayReviews();

});

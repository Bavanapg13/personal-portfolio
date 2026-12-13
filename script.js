// Get the recommendation form
const recommendationForm = document.getElementById(
    "recommendationForm"
);

// Handle recommendation submission
recommendationForm.addEventListener("submit", function (event) {
    event.preventDefault();
    addRecommendation();
});

// Add a new recommendation
function addRecommendation() {

    const nameInput = document.getElementById("visitor_name");
    const messageInput = document.getElementById("new_recommendation");

    const name = nameInput.value.trim() || "Anonymous";
    const message = messageInput.value.trim();

    // Validate recommendation
    if (message === "") {
        alert("Please enter a recommendation.");
        messageInput.focus();
        return;
    }

    // Create recommendation card
    const recommendation = document.createElement("div");
    recommendation.className = "recommendation";

    // Opening quotation mark
    const openingQuote = document.createElement("span");
    openingQuote.className = "quote";
    openingQuote.textContent = "“";

    // Recommendation text
    const recommendationText = document.createTextNode(
        " " + message + " "
    );

    // Closing quotation mark
    const closingQuote = document.createElement("span");
    closingQuote.className = "quote";
    closingQuote.textContent = "”";

    // Recommendation author
    const author = document.createElement("p");
    author.className = "recommendation-author";
    author.textContent = "— " + name;

    // Assemble recommendation card
    recommendation.appendChild(openingQuote);
    recommendation.appendChild(recommendationText);
    recommendation.appendChild(closingQuote);
    recommendation.appendChild(author);

    // Add recommendation to the page
    document.getElementById("all_recommendations")
        .appendChild(recommendation);

    // Clear form after successful submission
    recommendationForm.reset();

    // Display confirmation popup
    showPopup(true);
}

// Show or hide confirmation popup
function showPopup(visible) {

    const popup = document.getElementById("popup");

    popup.hidden = !visible;

    if (visible) {
        popup.querySelector("button").focus();
    } else {
        document.getElementById("new_recommendation").focus();
    }
}

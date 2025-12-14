function fetchJoke() {

    // Get output elements
    const questionEl = document.getElementById("question");
    const punchlineEl = document.getElementById("punchline");

    // Show loading state
    questionEl.innerText = "Loading joke...";
    punchlineEl.innerText = "";

    // Reliable Joke API (no CORS issues)
    fetch("https://official-joke-api.appspot.com/random_joke")
        .then(function (response) {
            // Convert response to JSON
            return response.json();
        })
        .then(function (data) {
            // Display joke
            questionEl.innerText = data.setup;
            punchlineEl.innerText = data.punchline;
        })
        .catch(function (error) {
            // Handle errors
            questionEl.innerText = "Failed to fetch joke 😢";
            punchlineEl.innerText = "Please check your internet connection.";
            console.error("Error fetching joke:", error);
        });
}

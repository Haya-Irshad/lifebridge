const query =
localStorage.getItem(
    "searchQuery"
);

document.getElementById(
    "searchQueryText"
).textContent =
query
? `Search Results for: ${query}`
: "No search entered";

document.getElementById(
    "resultsContainer"
).innerHTML = `
    <div class="card">

        <h3>Results Area</h3>

        <p>
            Real hospital results will be
            loaded here from the backend.
        </p>

    </div>
`;
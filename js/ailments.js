const searchBtn =
document.getElementById("searchAilmentBtn");

searchBtn.addEventListener("click", () => {

    const ailment =
    document.getElementById("ailmentInput")
    .value
    .trim();

    if (ailment === "") {

        alert(
            "Please enter a symptom."
        );

        return;
    }

    localStorage.setItem(
        "selectedAilment",
        ailment
    );

    window.location.href =
    "recommendation.html";

});
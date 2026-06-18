const symptom =
localStorage.getItem("selectedAilment");

document.getElementById(
    "symptomText"
).textContent =
symptom || "No symptom entered";

document.getElementById(
    "departmentText"
).textContent =
"Analyzing symptom...";
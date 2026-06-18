const sosButton =
document.getElementById("sosButton");

sosButton.addEventListener("click", () => {

    const confirmSOS = confirm(
        "Do you want to contact emergency services?"
    );

    if(confirmSOS){

        window.location.href = "tel:108";

    }

});

function callNumber(number){

    const confirmCall = confirm(
        `Call ${number}?`
    );

    if(confirmCall){

        window.location.href =
        `tel:${number}`;

    }

}
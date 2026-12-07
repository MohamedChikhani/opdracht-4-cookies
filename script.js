function acceptCookies() {
    document.getElementById("cookie-banner").style.display = "none";
}

function refuseCookies() {
    document.getElementById("cookie-text").innerText =
        "Serieus? Het zijn gewoon koekjes.";

    document.getElementById("refuse-button").style.display = "none";
    document.getElementById("refuse-again-button").style.display = "inline-block";
}

function refuseAgain() {
    document.getElementById("cookie-text").innerText =
        "Oke, dan eet ik ze zelf op.";

    document.getElementById("refuse-again-button").style.display = "none";

    document.getElementById("accept-button").innerText = "Sluiten";
}
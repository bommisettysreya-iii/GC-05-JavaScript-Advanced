function updateSignature() {

    const name = document.getElementById("nameInput").value.trim();
    const font = document.getElementById("fontSelect").value;

    const fullSig = document.getElementById("fullSignature");
    const shortSig = document.getElementById("shortSignature");

    // APPLY FONT DIRECTLY (NO CLASSES)
    fullSig.style.fontFamily = font;
    shortSig.style.fontFamily = font;

    if (name === "") {
        fullSig.innerText = "";
        shortSig.innerText = "";
        return;
    }

    // Full name
    fullSig.innerText = name;

    // Short name: First letter + last name
    const parts = name.split(" ");
    if (parts.length >= 2) {
        shortSig.innerText =
            parts[0].charAt(0).toUpperCase() + ". " + parts[parts.length - 1];
    } else {
        shortSig.innerText = name;
    }
}

const passkeys = {
    "V3CT0R-ADD": "challenges/magnitude.html",
    "V3CT0R-SUBTRACT": "challenges/dotproduct.html",
    "V3CT0R-SCALE": "challenges/normalizer.html",
    "M3GNITUDE-D0TPRODUCT-NORMAL!ZER": "challenges/crossproduct.html",
};

function unlockChallenge() {
    const passkey = document.getElementById("passkeyInput").value.trim().toUpperCase();
    const resultDiv = document.getElementById("result");

    if (passkeys[passkey]) {
        window.location.href = passkeys[passkey];
    } else {
        resultDiv.innerHTML = `
            <p style="color: #ff5555;">⚠️ Invalid passkey! The ghost laughs at your attempt...</p>
            <p>Try again, or check your tests for clues!</p>
        `;
    }
}

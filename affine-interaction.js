// affine-interaction.js
document.addEventListener("DOMContentLoaded", () => {

    const input = document.getElementById("affine-input");
    const keyA = document.getElementById("affine-key-a");
    const keyB = document.getElementById("affine-key-b");
    const result = document.getElementById("affine-result");

    // Encrypt button
    document.getElementById("affine-encrypt-btn").onclick = () => {
        processText(true);
    };

    // Decrypt button
    document.getElementById("affine-decrypt-btn").onclick = () => {
        processText(false);
    };

    // Brute Force button
    document.getElementById("affine-brute-force-btn").onclick = () => {
        bruteForceAttack();
    };

    // Calculate gcd
    function gcd(a, b) {
        while (b !== 0) {
            [a, b] = [b, a % b];
        }
        return a;
    }

    // Modular inverse
    function modInverse(a, m) {
        for (let i = 1; i < m; i++) {
            if ((a * i) % m === 1) return i;
        }
        return null;
    }

    // Encrypt or Decrypt
    function processText(isEncrypt) {
        const text = input.value.toUpperCase();
        const a = parseInt(keyA.value);
        const b = parseInt(keyB.value);

        if (!text || isNaN(a) || isNaN(b)) {
            result.textContent = "❌ Please enter text, key a and key b";
            return;
        }

        if (gcd(a, 26) !== 1) {
            result.textContent = "❌ Key a must be coprime with 26";
            return;
        }

        let output = "";
        const aInv = modInverse(a, 26);

        for (let char of text) {
            if (char >= "A" && char <= "Z") {
                let x = char.charCodeAt(0) - 65;
                let y;
                if (isEncrypt) {
                    y = (a * x + b) % 26;
                } else {
                    y = (aInv * (x - b + 26)) % 26;
                }
                output += String.fromCharCode(y + 65);
            } else {
                output += char;
            }
        }

        result.textContent = output;
    }

    // Brute Force Attack
    function bruteForceAttack() {
        const text = input.value.toUpperCase();
        if (!text) {
            result.textContent = "❌ Please enter a ciphertext!";
            return;
        }

        let possibleOutputs = "";

        // All valid 'a' values coprime with 26
        const validAs = [1,3,5,7,9,11,15,17,19,21,23,25];

        for (let a of validAs) {
            const aInv = modInverse(a, 26);
            if (!aInv) continue;

            for (let b = 0; b < 26; b++) {
                let decrypted = "";
                for (let char of text) {
                    if (char >= "A" && char <= "Z") {
                        let x = char.charCodeAt(0) - 65;
                        let y = (aInv * (x - b + 26)) % 26;
                        decrypted += String.fromCharCode(y + 65);
                    } else {
                        decrypted += char;
                    }
                }
                possibleOutputs += `a=${a}, b=${b}: ${decrypted}\n`;
            }
        }

        result.textContent = possibleOutputs;
    }

});
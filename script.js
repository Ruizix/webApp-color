const red = document.getElementById("red");
const green = document.getElementById("green");
const blue = document.getElementById("blue");

const redInput = document.getElementById("redInput");
const greenInput = document.getElementById("greenInput");
const blueInput = document.getElementById("blueInput");

const colorPicker = document.getElementById("colorPicker");

const colorBox = document.getElementById("colorBox");
const rgbValue = document.getElementById("rgbValue");
const hexValue = document.getElementById("hexValue");

function clamp(value) {
    return Math.min(255, Math.max(0, value));
}

function rgbToHex(r, g, b) {
    return "#" +
        r.toString(16).padStart(2, "0") +
        g.toString(16).padStart(2, "0") +
        b.toString(16).padStart(2, "0");
}

function hexToRgb(hex) {
    const r = parseInt(hex.substring(1, 3), 16);
    const g = parseInt(hex.substring(3, 5), 16);
    const b = parseInt(hex.substring(5, 7), 16);
    return { r, g, b };
}

function updateFromRGB() {
    const r = clamp(parseInt(red.value) || 0);
    const g = clamp(parseInt(green.value) || 0);
    const b = clamp(parseInt(blue.value) || 0);

    red.value = r;
    green.value = g;
    blue.value = b;

    redInput.value = r;
    greenInput.value = g;
    blueInput.value = b;

    const rgb = `rgb(${r}, ${g}, ${b})`;
    const hex = rgbToHex(r, g, b).toUpperCase();

    colorBox.style.backgroundColor = rgb;
    rgbValue.textContent = rgb;
    hexValue.textContent = hex;
    colorPicker.value = hex;
}

function updateFromPicker() {
    const hex = colorPicker.value;
    const { r, g, b } = hexToRgb(hex);

    red.value = r;
    green.value = g;
    blue.value = b;

    redInput.value = r;
    greenInput.value = g;
    blueInput.value = b;

    colorBox.style.backgroundColor = hex;
    rgbValue.textContent = `rgb(${r}, ${g}, ${b})`;
    hexValue.textContent = hex.toUpperCase();
}

// Eventos RGB
red.addEventListener("input", updateFromRGB);
green.addEventListener("input", updateFromRGB);
blue.addEventListener("input", updateFromRGB);

redInput.addEventListener("input", () => {
    red.value = clamp(redInput.value);
    updateFromRGB();
});

greenInput.addEventListener("input", () => {
    green.value = clamp(greenInput.value);
    updateFromRGB();
});

blueInput.addEventListener("input", () => {
    blue.value = clamp(blueInput.value);
    updateFromRGB();
});

// Evento Color Picker
colorPicker.addEventListener("input", updateFromPicker);

// Inicializar
updateFromRGB();

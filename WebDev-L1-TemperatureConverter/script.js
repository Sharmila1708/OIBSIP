
const temperature = document.getElementById("temperature");
const unit = document.getElementById("unit");
const convertBtn = document.getElementById("convertBtn");

const error = document.getElementById("error");
const results = document.getElementById("results");

convertBtn.addEventListener("click", function () {

    const value = temperature.value.trim();
    const selectedUnit = unit.value;

    error.textContent = "";
    results.hidden = true;

    if (value === "" || !Number.isFinite(Number(value))) {
        error.textContent = "Please enter a valid temperature.";
        return;
    }

    const temp = Number(value);
    let celsius;

    if (selectedUnit === "Celsius") {
        celsius = temp;
    } else if (selectedUnit === "Fahrenheit") {
        celsius = (temp - 32) * 5 / 9;
    } else {
        celsius = temp - 273.15;
    }

    if (celsius < -273.15) {
        error.textContent = "Temperature cannot be below absolute zero!";
        return;
    }

    const fahrenheit = (celsius * 9 / 5) + 32;
    const kelvin = celsius + 273.15;

    document.getElementById("celsiusResult").textContent =
        celsius.toFixed(2) + " °C";

    document.getElementById("fahrenheitResult").textContent =
        fahrenheit.toFixed(2) + " °F";

    document.getElementById("kelvinResult").textContent =
        kelvin.toFixed(2) + " K";

    results.hidden = false;
});
